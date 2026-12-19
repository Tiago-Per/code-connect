import Divider from '../atoms/Divider.tsx'
import SocialButton from '../atoms/SocialButton.tsx'

export type SocialProvider = 'github' | 'google'

type SocialLoginProps = {
  onSelect?: (provider: SocialProvider) => void
}

const providers: {
  id: SocialProvider
  label: string
  logoSrc: string
  logoWidth: number
  logoHeight: number
}[] = [
  {
    id: 'github',
    label: 'Github',
    logoSrc: '/github.png',
    logoWidth: 33,
    logoHeight: 32,
  },
  {
    id: 'google',
    label: 'Gmail',
    logoSrc: '/gmail.png',
    logoWidth: 28,
    logoHeight: 28,
  },
]

export default function SocialLogin({ onSelect }: SocialLoginProps) {
  return (
    <div className="flex flex-col gap-2">
      <Divider>ou entre com outras contas</Divider>
      <div className="flex items-center justify-center gap-6">
        {providers.map(({ id, label, logoSrc, logoWidth, logoHeight }) => (
          <SocialButton
            key={id}
            label={label}
            logoSrc={logoSrc}
            logoWidth={logoWidth}
            logoHeight={logoHeight}
            onClick={() => onSelect?.(id)}
          />
        ))}
      </div>
    </div>
  )
}
