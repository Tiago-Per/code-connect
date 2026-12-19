import type { SubmitEvent } from 'react'
import Button from '../atoms/Button.tsx'
import Icon from '../atoms/Icon.tsx'
import AuthSwitchLink from '../molecules/AuthSwitchLink.tsx'
import CheckboxField from '../molecules/CheckboxField.tsx'
import FormField from '../molecules/FormField.tsx'
import SocialLogin from '../molecules/SocialLogin.tsx'
import type { SocialProvider } from '../molecules/SocialLogin.tsx'

export type SignUpValues = {
  name: string
  email: string
  password: string
  remember: boolean
}

type SignUpFormProps = {
  onSubmit?: (values: SignUpValues) => void
  onSocialLogin?: (provider: SocialProvider) => void
  loginHref?: string
}

export default function SignUpForm({
  onSubmit,
  onSocialLogin,
  loginHref = '/login',
}: SignUpFormProps) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSubmit?.({
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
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
              label="Nome"
              name="name"
              autoComplete="name"
              placeholder="Nome completo"
              required
            />
            <FormField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Digite seu email"
              required
            />
            <div className="flex flex-col gap-2">
              <FormField
                label="Senha"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="******"
                required
              />
              <CheckboxField label="Lembrar-me" name="remember" defaultChecked />
            </div>
          </div>
          <Button type="submit" icon={<Icon name="arrow-right" />}>
            Cadastrar
          </Button>
        </form>
        <SocialLogin onSelect={onSocialLogin} />
      </div>
      <AuthSwitchLink
        layout="inline"
        prompt="Já tem conta?"
        href={loginHref}
        label="Faça seu login!"
        icon={<Icon name="login" className="size-6" />}
      />
    </div>
  )
}
