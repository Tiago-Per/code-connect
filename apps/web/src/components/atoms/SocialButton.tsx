import type { ButtonHTMLAttributes } from 'react'

type SocialButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> & {
  /** Provider name, shown below the logo (e.g. "Github"). */
  label: string
  /** Path to the provider's logo. */
  logoSrc: string
}

export default function SocialButton({
  label,
  logoSrc,
  className = '',
  type = 'button',
  ...rest
}: SocialButtonProps) {
  return (
    <button
      type={type}
      className={`flex cursor-pointer flex-col items-center gap-1 text-xs text-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
      {...rest}
    >
      <img src={logoSrc} alt="" className="size-8 object-contain" />
      {label}
    </button>
  )
}
