import type { ReactElement, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;
const base = (props: IconProps) => ({ width: 20, height: 20, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, ...props });

function Instagram(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-10.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
    </svg>
  );
}

function LinkedIn(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0Z" />
    </svg>
  );
}

function X(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3L17.61 20.65Z" />
    </svg>
  );
}

function Globe(props: IconProps) {
  return (
    <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20" />
    </svg>
  );
}

const socialIconMap: Record<string, (p: IconProps) => ReactElement> = {
  instagram: Instagram,
  linkedin: LinkedIn,
  x: X,
  twitter: X,
};

const LABEL: Record<string, string> = {
  instagram: "Instagram", linkedin: "LinkedIn", x: "X", twitter: "X",
};

export function SocialLinks({ socials, className = "", iconClassName = "h-5 w-5" }: { socials: Record<string, string | undefined | null>; className?: string; iconClassName?: string }) {
  const entries = Object.entries(socials ?? {}).filter(([, url]) => typeof url === "string" && url.trim().length > 0);
  if (entries.length === 0) return null;
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {entries.map(([platform, url]) => {
        const Icon = socialIconMap[platform.toLowerCase()] ?? Globe;
        const label = LABEL[platform.toLowerCase()] ?? platform;
        return (
          <li key={platform}>
            <a href={url as string} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="inline-flex items-center justify-center opacity-60 transition-opacity hover:opacity-100">
              <Icon className={iconClassName} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
