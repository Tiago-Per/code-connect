import LoginForm from '../components/organisms/LoginForm.tsx'
import AuthTemplate from '../components/templates/AuthTemplate.tsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.ts'

export default function LoginPage() {
  useDocumentTitle('Login')

  // The API is not connected yet: wire onSubmit / onSocialLogin here once it is.
  return (
    <AuthTemplate
      banner={{
        src: '/bannerlogin.webp',
        alt: 'Mulher sorrindo diante de um computador, em um ambiente com telas verdes.',
      }}
      title="Login"
      subtitle="Boas-vindas! Faça seu login."
      contentWidth="narrow"
    >
      <LoginForm />
    </AuthTemplate>
  )
}
