import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithRouter } from '../../test/renderWithRouter.tsx'
import SignUpForm from './SignUpForm.tsx'

describe('SignUpForm', () => {
  it('renders the fields, social options and login link', () => {
    renderWithRouter(<SignUpForm />)
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeChecked()
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Faça seu login!' }),
    ).toHaveAttribute('href', '/login')
  })

  it('submits the typed values', async () => {
    const onSubmit = vi.fn()
    renderWithRouter(<SignUpForm onSubmit={onSubmit} />)
    await userEvent.type(screen.getByLabelText('Nome'), 'Ana Silva')
    await userEvent.type(screen.getByLabelText('Email'), 'ana@example.com')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Ana Silva',
      email: 'ana@example.com',
      password: 'segredo',
      remember: true,
    })
  })

  it('does not submit while required fields are empty', async () => {
    const onSubmit = vi.fn()
    renderWithRouter(<SignUpForm onSubmit={onSubmit} />)
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('reports social login choices', async () => {
    const onSocialLogin = vi.fn()
    renderWithRouter(<SignUpForm onSocialLogin={onSocialLogin} />)
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onSocialLogin).toHaveBeenCalledWith('google')
  })
})
