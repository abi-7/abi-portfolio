// Small inline SVG icons. Decorative ones are aria-hidden; the buttons/links
// that wrap them carry the accessible label.

export function PlayIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function BackArrowIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0066FF" strokeWidth="2.5" aria-hidden="true">
      <path d="M15 4l-8 8 8 8" />
    </svg>
  );
}

export function HamburgerIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0066FF" strokeWidth="2" aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" aria-hidden="true">
      <path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function UpArrowIcon({ color = "#fff" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0066FF" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="#0066FF" />
    </svg>
  );
}

// Blue chat-app icon used on the metrics notification cards.
export function MessageAppIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "0 0 auto" }}>
      <rect width="24" height="24" rx="6" fill="#0066FF" />
      <path d="M6 8h12v7H10l-4 3z" fill="#fff" />
    </svg>
  );
}
