import React from 'react';

interface IconProps {
  className?: string;
}

export const MailOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="32"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <rect x="48" y="96" width="416" height="320" rx="40" ry="40" />
    <path d="M112 160l144 112 144-112" />
  </svg>
);

export const PhonePortraitOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="32"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <rect x="128" y="16" width="256" height="480" rx="48" ry="48" />
    <path d="M176 16h24a8 8 0 018 8h0a16 16 0 0016 16h64a16 16 0 0016-16h0a8 8 0 018-8h24" />
  </svg>
);

export const SchoolOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="32"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M32 192L256 64l224 128-224 128L32 192z" />
    <path d="M112 240v128l144 80 144-80V240M480 368V192" />
  </svg>
);

export const LocationOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="32"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M256 48c-79.5 0-144 61.39-144 137 0 87 96 224.87 131.25 272.49a15.77 15.77 0 0025.5 0C304 409.89 400 272.07 400 185c0-75.61-64.5-137-144-137z" />
    <circle cx="256" cy="192" r="48" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="44"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M112 184l144 144 144-144" />
  </svg>
);

export const BookOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="32"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M256 160c16-63.16 76.43-95.41 208-96a15.94 15.94 0 0116 16v288a16 16 0 01-16 16c-128 0-177.45 25.81-208 64-30.37-38-80-64-208-64-9.88 0-16-8.05-16-17.93V80a15.94 15.94 0 0116-16c131.57.59 192 32.84 208 96zM256 160v288" />
  </svg>
);

export const BriefcaseOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="32"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <rect x="32" y="128" width="448" height="320" rx="48" ry="48" />
    <path d="M144 128V96a32 32 0 0132-32h160a32 32 0 0132 32v32M480 240H32M320 240v24a8 8 0 01-8 8H200a8 8 0 01-8-8v-24" />
  </svg>
);

export const EyeOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="42"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M255.66 112c-77.94 0-157.89 45.11-220.83 135.33a16 16 0 00-.27 17.77C82.92 340.8 161.8 400 255.66 400c92.84 0 173.34-59.38 221.79-135.25a16.14 16.14 0 000-17.47C428.89 172.28 347.8 112 255.66 112z" />
    <circle cx="256" cy="256" r="80" />
  </svg>
);

export const CloseOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="48"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M368 368L144 144M368 144L144 368" />
  </svg>
);

export const PaperPlaneIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="currentColor"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M473 39.05a24 24 0 00-25.5-5.46L47.47 185h-.08a24 24 0 001 45.16l.41.13 137.3 58.63a16 16 0 0015.54-3.59L422 80a7.07 7.07 0 0110 10L226.66 310.26a16 16 0 00-3.59 15.54l58.65 137.38c.06.2.12.38.19.57 3.2 9.27 11.3 15.81 21.09 16.25h1a24.63 24.63 0 0023-15.46L478.39 64.62A24 24 0 00473 39.05z" />
  </svg>
);

export const DocumentOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="32"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M416 221.25V416a48 48 0 01-48 48H144a48 48 0 01-48-48V96a48 48 0 0148-48h98.75a32 32 0 0122.62 9.37l141.26 141.26a32 32 0 019.37 22.62z" />
    <path d="M256 56v120a32 32 0 0032 32h120" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="currentColor"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M444.17 32H70.28C49.85 32 32 46.7 32 66.89v374.72C32 461.91 49.85 480 70.28 480h373.78c20.54 0 35.94-18.21 35.94-38.39V66.89C480.12 46.7 464.6 32 444.17 32zM170.87 405.43h-64.18V202.12h64.18zm-32.09-231.05a36.93 36.93 0 1136.92-36.93 36.93 36.93 0 01-36.92 36.93zm273.51 231.05h-64.11V298.89c0-25.43-.47-58.14-35.42-58.14-35.44 0-40.86 27.68-40.86 56.28v108.4h-64.08V202.12h61.51v27.79h.86c8.56-16.21 29.49-33.32 60.7-33.32 64.93 0 76.9 42.73 76.9 98.31z" />
  </svg>
);

export const GitHubIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="currentColor"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M256 32C132.3 32 32 134.9 32 261.7c0 101.5 64.2 187.5 153.2 217.9a17.56 17.56 0 003.8.4c8.3 0 11.5-6.1 11.5-11.4 0-5.5-.2-19.9-.3-39.1a102.4 102.4 0 01-22.6 2.7c-43.1 0-52.9-33.5-52.9-33.5-10.2-26.5-24.9-33.6-24.9-33.6-19.5-13.7-.1-14.1 1.4-14.1h.1c22.5 2 34.3 23.8 34.3 23.8 11.2 19.6 26.2 25.1 39.6 25.1a63 63 0 0025.6-6c2-14.8 7.8-24.9 14.2-30.7-49.7-5.8-102-25.5-102-113.5 0-25.1 8.7-45.6 23-61.6-2.3-5.8-10-29.2 2.2-60.8a18.64 18.64 0 015-.5c8.1 0 26.4 3.1 56.6 24.1a208.21 208.21 0 01112.2 0c30.2-21 48.5-24.1 56.6-24.1a18.64 18.64 0 015 .5c12.2 31.6 4.5 55 2.2 60.8 14.3 16.1 23 36.6 23 61.6 0 88.2-52.4 107.6-102.3 113.3 8 7.1 15.2 21.1 15.2 42.5 0 30.7-.3 55.5-.3 63 0 5.4 3.1 11.5 11.4 11.5a19.35 19.35 0 004-.4C415.9 449.2 480 363.1 480 261.7 480 134.9 379.7 32 256 32z" />
  </svg>
);

export const CodeOutlineIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="36"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M160 368L32 256l128-112M352 368l128-112-128-112M304 96l-96 320" />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="currentColor"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M414.73 97.1A222.14 222.14 0 00256.94 32C134 32 33.92 131.58 33.87 254a220.61 220.61 0 0029.78 111L32 480l118.25-30.87a223.63 223.63 0 00106.6 27h.09c122.93 0 223-99.59 223.06-222A220.18 220.18 0 00414.73 97.1zM256.94 438.66h-.08a185.75 185.75 0 01-94.36-25.72l-6.77-4-70.17 18.32 18.73-68.09-4.41-7A183.46 183.46 0 0171.53 254c0-101.73 83.21-184.5 185.48-184.5a185 185 0 01185.33 184.64c-.04 101.74-83.26 184.52-185.4 184.52zm101.69-138.19c-5.57-2.78-33-16.2-38.08-18.05s-8.83-2.78-12.54 2.78-14.4 18-17.65 21.75-6.5 4.16-12.07 1.38-23.54-8.63-44.83-27.53c-16.57-14.71-27.75-32.87-31-38.42s-.35-8.56 2.44-11.32c2.51-2.49 5.57-6.48 8.36-9.72s3.72-5.56 5.57-9.26.93-6.94-.46-9.71-12.54-30.08-17.18-41.19c-4.53-10.82-9.12-9.35-12.54-9.52-3.25-.16-7-.2-10.69-.2a20.53 20.53 0 00-14.86 6.94c-5.11 5.56-19.51 19-19.51 46.28s20 53.68 22.76 57.38 39.3 59.73 95.21 83.76a323.11 323.11 0 0031.78 11.68c13.35 4.22 25.5 3.63 35.1 2.2 10.71-1.59 33-13.42 37.63-26.38s4.64-24.06 3.25-26.37-5.11-3.71-10.69-6.48z" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="currentColor"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M349.33 69.33a93.62 93.62 0 0193.34 93.34v186.66a93.62 93.62 0 01-93.34 93.34H162.67a93.62 93.62 0 01-93.34-93.34V162.67a93.62 93.62 0 0193.34-93.34h186.66m0-37.33H162.67C90.8 32 32 90.8 32 162.67v186.66C32 421.2 90.8 480 162.67 480h186.66C421.2 480 480 421.2 480 349.33V162.67C480 90.8 421.2 32 349.33 32z" />
    <path d="M377.33 162.67a28 28 0 1128-28 27.94 27.94 0 01-28 28zM256 181.33A74.67 74.67 0 11181.33 256 74.75 74.75 0 01256 181.33m0-37.33a112 112 0 10112 112 112 112 0 00-112-112z" />
  </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    stroke="currentColor"
    strokeWidth="36"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48M336 64h112v112M224 288L440 72" />
  </svg>
);

export const AiNeuralIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M12 14L24 9L36 14M12 14L9 24L12 34M36 14L39 24L36 34M12 34L24 39L36 34" opacity="0.45" />
    <path d="M12 14L24 24M36 14L24 24M9 24L24 24M39 24L24 24M12 34L24 24M36 34L24 24" opacity="0.7" />
    <circle cx="24" cy="9" r="3" fill="currentColor" fillOpacity="0.22" />
    <circle cx="12" cy="14" r="3" fill="currentColor" fillOpacity="0.22" />
    <circle cx="36" cy="14" r="3" fill="currentColor" fillOpacity="0.22" />
    <circle cx="9" cy="24" r="2.8" fill="currentColor" fillOpacity="0.22" />
    <circle cx="39" cy="24" r="2.8" fill="currentColor" fillOpacity="0.22" />
    <circle cx="12" cy="34" r="3" fill="currentColor" fillOpacity="0.22" />
    <circle cx="36" cy="34" r="3" fill="currentColor" fillOpacity="0.22" />
    <circle cx="24" cy="39" r="3" fill="currentColor" fillOpacity="0.22" />
    <circle cx="24" cy="24" r="5" fill="currentColor" fillOpacity="0.32" />
  </svg>
);

export const LlmRagIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M8 16L24 8L40 16L24 24L8 16Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M8 24L24 32L40 24" opacity="0.75" />
    <path d="M8 32L24 40L40 32" opacity="0.55" />
    <path d="M24 24V40" opacity="0.35" />
    <path d="M35 8L36.5 11.5L40 13L36.5 14.5L35 18L33.5 14.5L30 13L33.5 11.5L35 8Z" fill="currentColor" />
  </svg>
);

export const WebCodeIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <rect x="6" y="9" width="36" height="30" rx="5" fill="currentColor" fillOpacity="0.08" />
    <path d="M6 17H42" opacity="0.65" />
    <circle cx="11.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="16" cy="13" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="20.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
    <path d="M17.5 23.5L13 28L17.5 32.5" />
    <path d="M30.5 23.5L35 28L30.5 32.5" />
    <path d="M26 22.5L22 33.5" opacity="0.85" />
  </svg>
);

export const DsaTreeIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="1em"
    height="1em"
    aria-hidden="true"
  >
    <path d="M24 14L14 23M24 14L34 23M14 28L9.5 35M14 28L18.5 35M34 28L29.5 35M34 28L38.5 35" opacity="0.7" />
    <circle cx="24" cy="10.5" r="3.8" fill="currentColor" fillOpacity="0.28" />
    <circle cx="14" cy="25" r="3.5" fill="currentColor" fillOpacity="0.2" />
    <circle cx="34" cy="25" r="3.5" fill="currentColor" fillOpacity="0.2" />
    <circle cx="9" cy="37.5" r="2.8" fill="currentColor" fillOpacity="0.16" />
    <circle cx="19" cy="37.5" r="2.8" fill="currentColor" fillOpacity="0.16" />
    <circle cx="29" cy="37.5" r="2.8" fill="currentColor" fillOpacity="0.16" />
    <circle cx="39" cy="37.5" r="2.8" fill="currentColor" fillOpacity="0.16" />
  </svg>
);


