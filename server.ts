import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DEFAULT_RECIPIENT = 'gayathriballa108@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  existing.count += 1;
  return false;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendViaResend(params: {
  recipient: string;
  senderName: string;
  senderEmail: string;
  message: string;
  apiKey: string;
}) {
  const fromAddress =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    'Portfolio Contact <onboarding@resend.dev>';

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [params.recipient],
      reply_to: params.senderEmail,
      subject: `Portfolio Inquiry from ${params.senderName}`,
      text: `Name: ${params.senderName}\nEmail: ${params.senderEmail}\n\nMessage:\n${params.message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
          <h2 style="margin: 0 0 12px;">New Portfolio Contact Message</h2>
          <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(params.senderName)}</p>
          <p style="margin: 0 0 16px;"><strong>Email:</strong> ${escapeHtml(params.senderEmail)}</p>
          <div style="padding: 12px 16px; background: #f3f4f6; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(params.message)}</div>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errBody}`);
  }
}

async function sendViaSmtp(params: {
  recipient: string;
  senderName: string;
  senderEmail: string;
  message: string;
  smtpUser: string;
  smtpPass: string;
}) {
  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = port === 465;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: params.smtpUser,
      pass: params.smtpPass,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${params.smtpUser}>`,
    to: params.recipient,
    replyTo: `"${params.senderName.replace(/"/g, '')}" <${params.senderEmail}>`,
    subject: `Portfolio Inquiry from ${params.senderName}`,
    text: `Name: ${params.senderName}\nEmail: ${params.senderEmail}\n\nMessage:\n${params.message}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
        <h2 style="margin: 0 0 12px;">New Portfolio Contact Message</h2>
        <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(params.senderName)}</p>
        <p style="margin: 0 0 16px;"><strong>Email:</strong> ${escapeHtml(params.senderEmail)}</p>
        <div style="padding: 12px 16px; background: #f3f4f6; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(params.message)}</div>
      </div>
    `,
  });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        configured: true,
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const rawName = typeof body?.fullName === 'string' ? body.fullName : '';
    const rawEmail = typeof body?.email === 'string' ? body.email : '';
    const rawMessage = typeof body?.message === 'string' ? body.message : '';

    const senderName = sanitizeHeaderValue(rawName);
    const senderEmail = sanitizeHeaderValue(rawEmail);
    const message = rawMessage.trim();

    if (senderName.length < 1 || senderName.length > 120) {
      res.status(400).json({
        ok: false,
        configured: true,
        error: 'Please enter a valid full name (1 to 120 characters).',
      });
      return;
    }

    if (
      senderEmail.length < 3 ||
      senderEmail.length > 254 ||
      !EMAIL_REGEX.test(senderEmail)
    ) {
      res.status(400).json({
        ok: false,
        configured: true,
        error: 'Please enter a valid email address.',
      });
      return;
    }

    if (message.length < 1 || message.length > 4000) {
      res.status(400).json({
        ok: false,
        configured: true,
        error: 'Please enter a message (1 to 4000 characters).',
      });
      return;
    }

    const recipient =
      process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const smtpUser = process.env.SMTP_USER?.trim() || recipient;
    const smtpPass = process.env.SMTP_PASS?.trim();

    if (!resendApiKey && !smtpPass) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'Direct email delivery is not configured yet. Add SMTP_PASS (Gmail App Password) or RESEND_API_KEY in AI Studio Secrets.',
      });
      return;
    }

    try {
      if (resendApiKey) {
        await sendViaResend({
          recipient,
          senderName,
          senderEmail,
          message,
          apiKey: resendApiKey,
        });
      } else if (smtpPass) {
        await sendViaSmtp({
          recipient,
          senderName,
          senderEmail,
          message,
          smtpUser,
          smtpPass,
        });
      }

      res.status(200).json({ ok: true, configured: true });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown mail transport error';
      console.error('Contact email dispatch failed:', errorMessage);
      res.status(502).json({
        ok: false,
        configured: true,
        error:
          'Unable to deliver the email right now. Please try again or email directly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
