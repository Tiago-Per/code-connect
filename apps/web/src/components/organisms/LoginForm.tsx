import type { SubmitEvent } from 'react'
import Button from '../atoms/Button.tsx'
import Icon from '../atoms/Icon.tsx'
import TextLink from '../atoms/TextLink.tsx'
import AuthSwitchLink from '../molecules/AuthSwitchLink.tsx'
import CheckboxField from '../molecules/CheckboxField.tsx'
import FormField from '../molecules/FormField.tsx'
import SocialLogin from '../molecules/SocialLogin.tsx'
import type { SocialProvider } from '../molecules/SocialLogin.tsx'

export type LoginValues = {
  identifier: string
  password: string
  remember: boolean
}

type LoginFormProps = {
  onSubmit?: (values: LoginValues) => void
  onSocialLogin?: (provider: SocialProvider) => void
  forgotPasswordHref?: string
  signUpHref?: string
}

export default function LoginForm({
  onSubmit,
  onSocialLogin,
  forgotPasswordHref = '/recuperar-senha',
  signUpHref = '/cadastro',
}: LoginFormProps) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSubmit?.({
      identifier: String(data.get('identifier') ?? ''),
      password: String(data.get('password') ?? ''),
      remember: data.get('remember') === 'on',
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <FormField
              label="Email ou usuário"
              name="identifier"
              autoComplete="username"
              placeholder="usuario123"
              required
            />
            <div className="flex flex-col gap-2">
              <FormField
                label="Senha"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="******"
                required
              />
              <div className="flex items-center justify-between">
                <CheckboxField label="Lembrar-me" name="remember" defaultChecked />
                <TextLink href={forgotPasswordHref} className="text-sm">
                  Esqueci a senha
                </TextLink>
              </div>
            </div>
          </div>
          <Button type="submit" icon={<Icon name="arrow-right" />}>
            Login
          </Button>
        </form>
        <SocialLogin onSelect={onSocialLogin} />
      </div>
      <AuthSwitchLink
        prompt="Ainda não tem conta?"
        href={signUpHref}
        label="Crie seu cadastro!"
        icon={<Icon name="clipboard" className="size-6" />}
      />
    </div>
  )
}
