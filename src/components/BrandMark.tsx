export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  const strokePrimary = inverse ? '#FFFFFF' : '#14452F';
  const accentFill = inverse ? '#8FD0AE' : '#0F2238';

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="3" stroke={strokePrimary} strokeWidth="1.75" />
      <path
        d="M7 16.5C7 11.2 10.6 7.5 16.8 7.2C16.5 13.4 12.8 17 7.5 17"
        stroke={strokePrimary}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 16.8L12.6 11.4"
        stroke={accentFill}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
