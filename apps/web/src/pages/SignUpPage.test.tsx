import { screen } from '@testing-library/react'
import { renderWithRouter } from '../test/renderWithRouter.tsx'
import SignUpPage from './SignUpPage.tsx'

describe('SignUpPage', () => {
  it('shows the sign up heading and form', () => {
    renderWithRouter(<SignUpPage />)
    expect(
      screen.getByRole('heading', { name: 'Cadastro' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Cadastrar' }),
    ).toBeInTheDocument()
  })

  it('names the page in the browser tab', () => {
    renderWithRouter(<SignUpPage />)
    expect(document.title).toBe('Cadastro | Code Connect')
  })
})
