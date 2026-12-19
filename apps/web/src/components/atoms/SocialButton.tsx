import type { ButtonHTMLAttributes } from 'react'

type SocialButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> & {
  /** Provider name, shown below the logo (e.g. "Github"). */
  label: string
  /** Path to the provider's logo. */
  logoSrc: string
  /** Intrinsic size of the logo, so its space is reserved before it loads. */
  logoWidth: number
  logoHeight: number
}

export default function SocialButton({
  label,
  logoSrc,
  logoWidth,
  logoHeight,
  className = '',
  type = 'button',
  ...rest
}: SocialButtonProps) {
  return (
    <button
      type={type}
      className={`flex cursor-pointer flex-col items-center gap-1 text-xs text-offwhite hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
      {...rest}
    >
      <img src={logoSrc} alt="" width={logoWidth} height={logoHeight} />
      {label}
    </button>
  )
}
