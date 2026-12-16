import type { ReactNode } from 'react'
import TextLink from '../atoms/TextLink.tsx'

type AuthSwitchLinkProps = {
  prompt: string
  href: string
  label: string
  icon?: ReactNode
}

/** "Ainda não tem conta? Crie seu cadastro!" — sends the user to the sibling auth page. */
export default function AuthSwitchLink({
  prompt,
  href,
  label,
  icon,
}: AuthSwitchLinkProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="text-base">{prompt}</p>
      <TextLink
        href={href}
        underline="hover"
        className="flex items-center gap-3 text-lg text-brand"
      >
        {label}
        {icon}
      </TextLink>
    </div>
  )
}
