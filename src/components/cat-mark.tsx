export function CatMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <path d="M7 14 L11 5 L15 14" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M17 14 L21 5 L25 14" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="5.5" y="14" width="21" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 21 H15" stroke="currentColor" strokeWidth="1.8" />
      <path d="M17 21 H20" stroke="var(--color-accent)" strokeWidth="1.8" />
    </svg>
  );
}
