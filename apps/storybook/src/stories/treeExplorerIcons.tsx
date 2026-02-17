import type { ReactNode } from 'react';

function IconWrap({ children, title }: { children: ReactNode; title: string }) {
  return (
    <span aria-label={title} title={title} style={{ width: 14, height: 14, display: 'inline-flex', alignItems: 'center' }}>
      {children}
    </span>
  );
}

export function EyeOpenIcon() {
  return (
    <IconWrap title="Visible">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
        <circle cx="12" cy="12" r="2.8" />
      </svg>
    </IconWrap>
  );
}

export function EyeOffIcon() {
  return (
    <IconWrap title="Hidden">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 3 21 21" />
        <path d="M10.6 6.2A10.7 10.7 0 0 1 12 6c6.5 0 10 6 10 6a17.3 17.3 0 0 1-4 4.6" />
        <path d="M6.2 6.3C3.8 8 2 12 2 12s3.5 6 10 6c1.4 0 2.7-.3 3.9-.8" />
      </svg>
    </IconWrap>
  );
}

export function LockIcon() {
  return (
    <IconWrap title="Locked">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 1 1 8 0v3" />
      </svg>
    </IconWrap>
  );
}

export function LinkIcon() {
  return (
    <IconWrap title="Linked">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M10 14 14 10" />
        <path d="M7.5 16.5 5 19a3 3 0 1 1-4.2-4.2l2.5-2.5a3 3 0 0 1 4.2 0" />
        <path d="m16.5 7.5 2.5-2.5a3 3 0 1 1 4.2 4.2l-2.5 2.5a3 3 0 0 1-4.2 0" />
      </svg>
    </IconWrap>
  );
}

export function TypeIcon({ type }: { type: string }) {
  const key = type.toLowerCase();
  const glyph = key.includes('scene')
    ? 'S'
    : key.includes('light')
      ? 'L'
      : key.includes('group')
        ? 'G'
        : key.includes('camera')
          ? 'C'
          : key.includes('mesh')
            ? 'M'
            : key.includes('material')
              ? 'MT'
              : key.includes('texture')
                ? 'TX'
                : 'N';

  return (
    <IconWrap title={type}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <text x="12" y="15.2" textAnchor="middle" fontSize="8" fill="currentColor" stroke="none">
          {glyph}
        </text>
      </svg>
    </IconWrap>
  );
}
