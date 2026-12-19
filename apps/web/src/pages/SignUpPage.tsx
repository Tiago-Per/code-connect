import SignUpForm from '../components/organisms/SignUpForm.tsx'
import AuthTemplate from '../components/templates/AuthTemplate.tsx'

export default function SignUpPage() {
  // The API is not connected yet: wire onSubmit / onSocialLogin here once it is.
  return (
    <AuthTemplate
      banner={{
        src: '/bannercadastro.png',
        alt: 'Mulher de óculos usando um notebook, diante de telas verdes com várias pessoas.',
      }}
      title="Cadastro"
      subtitle="Olá! Preencha seus dados."
    >
      <SignUpForm />
    </AuthTemplate>
  )
}
