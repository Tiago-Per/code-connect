import { screen } from '@testing-library/react'
import { renderWithRouter } from '../../test/renderWithRouter.tsx'
import AuthSwitchLink from './AuthSwitchLink.tsx'

describe('AuthSwitchLink', () => {
  it('renders the prompt and a link to the other page', () => {
    renderWithRouter(
      <AuthSwitchLink
        prompt="Ainda não tem conta?"
        href="/cadastro"
        label="Crie seu cadastro!"
      />,
    )
    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Crie seu cadastro!' }),
    ).toHaveAttribute('href', '/cadastro')
  })
})
