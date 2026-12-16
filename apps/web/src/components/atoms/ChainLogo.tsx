type ChainLogoProps = {
  className?: string
}

/** Decorative oversized logo mark used on the auth pages' background. */
export default function ChainLogo({ className = '' }: ChainLogoProps) {
  return (
    <svg
      viewBox="0 0 230 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="46"
      aria-hidden="true"
      className={className}
    >
      <rect x="23" y="140" width="130" height="190" rx="65" />
      <path d="M77 140V90a65 65 0 0 1 65-65h23a42 42 0 0 1 42 42v120" />
    </svg>
  )
}
