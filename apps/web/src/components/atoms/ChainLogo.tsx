type ChainLogoProps = {
  className?: string
}

/** Decorative oversized logo mark used on the auth pages' background. */
export default function ChainLogo({ className = '' }: ChainLogoProps) {
  return (
    <img
      src="/symbol.svg"
      alt=""
      aria-hidden="true"
      width={407}
      height={486}
      fetchPriority="high"
      className={`pointer-events-none h-auto ${className}`}
    />
  )
}
