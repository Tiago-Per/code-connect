import SignUpForm from '../components/organisms/SignUpForm.tsx'
import AuthTemplate from '../components/templates/AuthTemplate.tsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.ts'

export default function SignUpPage() {
  useDocumentTitle('Cadastro')

  // The API is not connected yet: wire onSubmit / onSocialLogin here once it is.
  return (
    <AuthTemplate
      banner={{
        src: '/bannercadastro.webp',
        alt: 'Mulher de óculos usando um notebook, diante de telas verdes com várias pessoas.',
      }}
      title="Cadastro"
      subtitle="Olá! Preencha seus dados."
    >
      <SignUpForm />
    </AuthTemplate>
  )
}
