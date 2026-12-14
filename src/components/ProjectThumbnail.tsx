import React from 'react';
import {
  CredentialVisualKey,
  ProjectVisualKey,
} from '../data/portfolioData';

export const ProjectThumbnail: React.FC<{
  visualKey: ProjectVisualKey;
  title: string;
}> = ({ visualKey, title }) => {
  switch (visualKey) {
    case 'ragfoundry':
      return (
        <svg
          viewBox="0 0 400 260"
          className="w-full h-full block"
          role="img"
          aria-label={title}
        >
          <rect width="400" height="260" fill="#18181a" />
          <path
            d="M0 52h400M0 104h400M0 156h400M0 208h400M80 0v260M160 0v260M240 0v260M320 0v260"
            stroke="#262629"
            strokeWidth="1"
          />
          <rect x="28" y="34" width="104" height="44" rx="8" fill="#222225" stroke="#383838" />
          <text x="42" y="54" fill="#ffdb70" fontSize="11" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            PDF / DOCX
          </text>
          <text x="42" y="69" fill="#9f9fa4" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif">
            Chunk &amp; Embed
          </text>
          <rect x="28" y="96" width="104" height="44" rx="8" fill="#222225" stroke="#383838" />
          <text x="42" y="116" fill="#ffdb70" fontSize="11" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            FAISS Index
          </text>
          <text x="42" y="131" fill="#9f9fa4" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif">
            Top-K Retrieval
          </text>
          <rect x="28" y="158" width="104" height="44" rx="8" fill="#222225" stroke="#383838" />
          <text x="42" y="178" fill="#fafafa" fontSize="11" fontWeight="500" fontFamily="'Plus Jakarta Sans', sans-serif">
            Ollama / Gemini
          </text>
          <text x="42" y="193" fill="#9f9fa4" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif">
            Grounded LLM
          </text>
          <path d="M132 56h32v62h-32M132 180h32v-62" stroke="#d4af37" strokeWidth="1.5" fill="none" />
          <line x1="164" y1="118" x2="188" y2="118" stroke="#ffdb70" strokeWidth="1.8" />
          <rect x="188" y="34" width="184" height="168" rx="10" fill="#1f1f22" stroke="#383838" />
          <rect x="202" y="50" width="90" height="8" rx="4" fill="#ffdb70" opacity="0.9" />
          <rect x="202" y="68" width="150" height="6" rx="3" fill="#3a3a3f" />
          <rect x="202" y="82" width="136" height="6" rx="3" fill="#3a3a3f" />
          <rect x="202" y="106" width="154" height="42" rx="6" fill="#161618" stroke="#2f2f34" />
          <rect x="212" y="117" width="120" height="6" rx="3" fill="#d6d6d6" opacity="0.7" />
          <rect x="212" y="130" width="96" height="6" rx="3" fill="#ffdb70" opacity="0.65" />
          <text x="202" y="182" fill="#9f9fa4" fontSize="10" fontFamily="'Plus Jakarta Sans', sans-serif">
            FastAPI · SQLite · Multi-Turn
          </text>
        </svg>
      );

    case 'quant-terminal':
      return (
        <svg
          viewBox="0 0 400 260"
          className="w-full h-full block"
          role="img"
          aria-label={title}
        >
          <rect width="400" height="260" fill="#18181a" />
          <rect x="24" y="24" width="352" height="212" rx="12" fill="#1e1e20" stroke="#383838" />
          <text x="42" y="50" fill="#fafafa" fontSize="12" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            5-Day Forecast · SHAP &amp; 30+ Indicators
          </text>
          <line x1="42" y1="64" x2="358" y2="64" stroke="#2d2d30" strokeWidth="1" />
          <path
            d="M44 178 L86 164 L120 170 L158 134 L198 144 L236 108 L274 118 L314 82 L352 90"
            fill="none"
            stroke="#ffdb70"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 178 L86 164 L120 170 L158 134 L198 144 L236 108 L274 118 L314 82 L352 90 L352 194 L44 194 Z"
            fill="#ffdb70"
            opacity="0.1"
          />
          <rect x="64" y="152" width="8" height="24" rx="2" fill="#d4af37" />
          <rect x="154" y="122" width="8" height="30" rx="2" fill="#ffdb70" />
          <rect x="232" y="96" width="8" height="28" rx="2" fill="#ffdb70" />
          <rect x="310" y="72" width="8" height="28" rx="2" fill="#ffdb70" />
          <text x="42" y="218" fill="#9f9fa4" fontSize="10" fontFamily="'Plus Jakarta Sans', sans-serif">
            XGBoost · LSTM · GRU · Transformer · Chart.js
          </text>
        </svg>
      );

    case 'churn-prediction':
      return (
        <svg
          viewBox="0 0 400 260"
          className="w-full h-full block"
          role="img"
          aria-label={title}
        >
          <rect width="400" height="260" fill="#18181a" />
          <rect x="26" y="26" width="348" height="208" rx="12" fill="#1e1e20" stroke="#383838" />
          <text x="46" y="54" fill="#fafafa" fontSize="12" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            Customer Churn Risk Classifier
          </text>
          <rect x="46" y="76" width="144" height="104" rx="8" fill="#161618" stroke="#2f2f34" />
          <text x="60" y="98" fill="#ffdb70" fontSize="10" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            Feature Signals
          </text>
          <rect x="60" y="112" width="110" height="7" rx="3.5" fill="#383838" />
          <rect x="60" y="112" width="88" height="7" rx="3.5" fill="#ffdb70" />
          <rect x="60" y="130" width="110" height="7" rx="3.5" fill="#383838" />
          <rect x="60" y="130" width="68" height="7" rx="3.5" fill="#d4af37" />
          <rect x="60" y="148" width="110" height="7" rx="3.5" fill="#383838" />
          <rect x="60" y="148" width="52" height="7" rx="3.5" fill="#9f9fa4" />
          <rect x="210" y="76" width="144" height="104" rx="8" fill="#161618" stroke="#2f2f34" />
          <circle cx="282" cy="122" r="28" fill="none" stroke="#383838" strokeWidth="7" />
          <circle
            cx="282"
            cy="122"
            r="28"
            fill="none"
            stroke="#ffdb70"
            strokeWidth="7"
            strokeDasharray="132 176"
            strokeLinecap="round"
            transform="rotate(-90 282 122)"
          />
          <text x="266" y="126" fill="#fafafa" fontSize="12" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            Flask
          </text>
          <text x="46" y="212" fill="#9f9fa4" fontSize="10" fontFamily="'Plus Jakarta Sans', sans-serif">
            Scikit-learn · TensorFlow/Keras · EDA
          </text>
        </svg>
      );

    case 'fake-news':
      return (
        <svg
          viewBox="0 0 400 260"
          className="w-full h-full block"
          role="img"
          aria-label={title}
        >
          <rect width="400" height="260" fill="#18181a" />
          <rect x="26" y="26" width="348" height="208" rx="12" fill="#1e1e20" stroke="#383838" />
          <text x="46" y="54" fill="#fafafa" fontSize="12" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            NLP Authenticity Pipeline
          </text>
          <rect x="46" y="78" width="90" height="92" rx="8" fill="#161618" stroke="#2f2f34" />
          <text x="58" y="102" fill="#ffdb70" fontSize="10" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            Tokenize
          </text>
          <rect x="58" y="114" width="64" height="5" rx="2.5" fill="#444449" />
          <rect x="58" y="126" width="52" height="5" rx="2.5" fill="#444449" />
          <rect x="58" y="138" width="60" height="5" rx="2.5" fill="#444449" />
          <line x1="136" y1="124" x2="155" y2="124" stroke="#ffdb70" strokeWidth="1.5" />
          <rect x="155" y="78" width="90" height="92" rx="8" fill="#161618" stroke="#2f2f34" />
          <text x="169" y="102" fill="#ffdb70" fontSize="10" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            TF-IDF
          </text>
          <text x="169" y="122" fill="#d6d6d6" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif">
            [0.42, 0.18,
          </text>
          <text x="169" y="136" fill="#d6d6d6" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif">
            0.79, 0.05]
          </text>
          <line x1="245" y1="124" x2="264" y2="124" stroke="#ffdb70" strokeWidth="1.5" />
          <rect x="264" y="78" width="90" height="92" rx="8" fill="#161618" stroke="#ffdb70" strokeOpacity="0.6" />
          <text x="276" y="102" fill="#ffdb70" fontSize="10" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            LogReg
          </text>
          <text x="276" y="126" fill="#fafafa" fontSize="11" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            Real / Fake
          </text>
          <text x="276" y="144" fill="#9f9fa4" fontSize="9" fontFamily="'Plus Jakarta Sans', sans-serif">
            Classifier
          </text>
          <text x="46" y="212" fill="#9f9fa4" fontSize="10" fontFamily="'Plus Jakarta Sans', sans-serif">
            Python · Scikit-learn · TF-IDF · NLP
          </text>
        </svg>
      );

    case 'railwaygo':
      return (
        <svg
          viewBox="0 0 400 260"
          className="w-full h-full block"
          role="img"
          aria-label={title}
        >
          <rect width="400" height="260" fill="#18181a" />
          <rect x="26" y="26" width="348" height="208" rx="12" fill="#1e1e20" stroke="#383838" />
          <path d="M50 130h300M130 66v128M270 66v128" stroke="#2e2e33" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M84 166 L130 130 L270 130 L314 88"
            fill="none"
            stroke="#ffdb70"
            strokeWidth="3"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
          <circle cx="84" cy="166" r="7" fill="#fafafa" />
          <circle cx="314" cy="88" r="9" fill="#ffdb70" />
          <rect x="44" y="42" width="124" height="26" rx="6" fill="#161618" stroke="#383838" />
          <text x="56" y="59" fill="#ffdb70" fontSize="10" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
            Station Exit Map
          </text>
          <rect x="242" y="174" width="112" height="28" rx="6" fill="#161618" stroke="#383838" />
          <text x="254" y="192" fill="#fafafa" fontSize="10" fontWeight="500" fontFamily="'Plus Jakarta Sans', sans-serif">
            East Gate · 85m
          </text>
          <text x="46" y="216" fill="#9f9fa4" fontSize="10" fontFamily="'Plus Jakarta Sans', sans-serif">
            HTML · CSS · JavaScript · Accessible Routing
          </text>
        </svg>
      );
  }
};

export const CredentialBanner: React.FC<{
  visualKey: CredentialVisualKey;
  issuer: string;
  title: string;
}> = ({ visualKey, issuer, title }) => {
  const accentMap: Record<
    CredentialVisualKey,
    {
      badge: string;
      sub: string;
      bg: string;
      badgeColor: string;
      bar: string;
      motifColor: string;
    }
  > = {
    'ey-microsoft': {
      badge: 'EY × MICROSOFT',
      sub: 'AI Skills Passport',
      bg: 'from-[#f4fbf8] via-[#ffffff] to-[#e6f6ef] dark:from-[#16241e] dark:via-[#141a18] dark:to-[#0f1412]',
      badgeColor: 'text-emerald-700 dark:text-emerald-300',
      bar: 'from-emerald-500 to-teal-400',
      motifColor: 'text-emerald-500/15 dark:text-emerald-400/15',
    },
    coursera: {
      badge: 'COURSERA',
      sub: 'AI Essentials V2',
      bg: 'from-[#f8f5ff] via-[#ffffff] to-[#eee7fc] dark:from-[#1f182c] dark:via-[#17141f] dark:to-[#100e16]',
      badgeColor: 'text-violet-700 dark:text-violet-300',
      bar: 'from-violet-500 to-fuchsia-400',
      motifColor: 'text-violet-500/15 dark:text-violet-400/15',
    },
    nptel: {
      badge: 'NPTEL',
      sub: 'Deep Learning · SNA',
      bg: 'from-[#fff5f7] via-[#ffffff] to-[#fce7ed] dark:from-[#26161b] dark:via-[#1b1416] dark:to-[#130f11]',
      badgeColor: 'text-rose-700 dark:text-rose-300',
      bar: 'from-rose-500 to-pink-400',
      motifColor: 'text-rose-500/15 dark:text-rose-400/15',
    },
    cisco: {
      badge: 'CISCO ACADEMY',
      sub: 'HTML · CSS · JS · Python',
      bg: 'from-[#fdfaf2] via-[#ffffff] to-[#f8eed6] dark:from-[#241e13] dark:via-[#1b1711] dark:to-[#13100d]',
      badgeColor: 'text-amber-700 dark:text-amber-300',
      bar: 'from-amber-500 to-orange-400',
      motifColor: 'text-amber-500/15 dark:text-amber-400/15',
    },
    sololearn: {
      badge: 'SOLOLEARN',
      sub: 'Python · Web Dev',
      bg: 'from-[#f2fbfa] via-[#ffffff] to-[#e2f5f3] dark:from-[#142322] dark:via-[#131a1a] dark:to-[#0e1414]',
      badgeColor: 'text-teal-700 dark:text-teal-300',
      bar: 'from-teal-500 to-emerald-400',
      motifColor: 'text-teal-500/15 dark:text-teal-400/15',
    },
    leetcode: {
      badge: '350+ LEETCODE',
      sub: 'ASME-SRIC Top 10',
      bg: 'from-[#fdf5fc] via-[#ffffff] to-[#f9e7f6] dark:from-[#251727] dark:via-[#1a131b] dark:to-[#120e13]',
      badgeColor: 'text-fuchsia-700 dark:text-fuchsia-300',
      bar: 'from-fuchsia-500 to-rose-400',
      motifColor: 'text-fuchsia-500/15 dark:text-fuchsia-400/15',
    },
    'asme-sric': {
      badge: 'ASME-SRIC',
      sub: 'Top 10 Project Expo',
      bg: 'from-[#fdfaf2] via-[#ffffff] to-[#f8eed6] dark:from-[#241e13] dark:via-[#1b1711] dark:to-[#13100d]',
      badgeColor: 'text-amber-700 dark:text-amber-300',
      bar: 'from-amber-500 to-orange-400',
      motifColor: 'text-amber-500/15 dark:text-amber-400/15',
    },
  };

  const info = accentMap[visualKey];

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between p-6 bg-gradient-to-br ${info.bg} border-b border-black/[0.06] dark:border-white/[0.06] overflow-hidden select-none`}
      role="img"
      aria-label={`${issuer} - ${title}`}
    >
      {/* Decorative Orbital Corner Rings */}
      <svg
        viewBox="0 0 120 120"
        className={`pointer-events-none absolute -right-5 -bottom-5 w-32 h-32 ${info.motifColor} transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-12`}
        fill="none"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="60" cy="60" r="30" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="14" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className={`text-[11px] font-semibold tracking-[0.14em] ${info.badgeColor}`}>
          {info.badge}
        </span>
        <span className={`h-[2.5px] w-8 group-hover:w-14 transition-all duration-300 bg-gradient-to-r ${info.bar} rounded-full`} />
      </div>

      <div className="relative z-10">
        <p className="text-[20px] font-bold font-[family-name:var(--ff-display)] tracking-[-0.02em] text-zinc-950 dark:text-[#f4f2ec] leading-snug mb-1">
          {title}
        </p>
        <p className="text-[13px] font-normal text-zinc-600 dark:text-zinc-300/80">
          {info.sub}
        </p>
      </div>
    </div>
  );
};
