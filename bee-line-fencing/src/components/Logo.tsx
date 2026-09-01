export default function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="6" width="3" height="22" fill="var(--accent)" />
      <rect x="14.5" y="6" width="3" height="22" fill="var(--accent)" />
      <rect x="25" y="6" width="3" height="22" fill="var(--accent)" />
      <rect x="2" y="13" width="28" height="3" fill="var(--accent)" />
    </svg>
  )
}
