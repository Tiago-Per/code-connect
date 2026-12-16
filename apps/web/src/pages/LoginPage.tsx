import LoginForm from '../components/organisms/LoginForm.tsx'
import AuthTemplate from '../components/templates/AuthTemplate.tsx'

export default function LoginPage() {
  // The API is not connected yet: wire onSubmit / onSocialLogin here once it is.
  return (
    <AuthTemplate
      banner={{
        src: '/bannerlogin.png',
        alt: 'Mulher sorrindo diante de um computador, em um ambiente com telas verdes. Logo Code Connect.',
      }}
      title="Login"
      subtitle="Boas-vindas! Faça seu login."
    >
      <LoginForm />
    </AuthTemplate>
  )
}
