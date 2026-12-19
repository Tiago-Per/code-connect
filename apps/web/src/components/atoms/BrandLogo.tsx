type BrandLogoProps = {
  className?: string
}

export default function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <img
      src="/logo.svg"
      alt="Code Connect"
      width={128}
      height={40}
      className={className}
    />
  )
}
