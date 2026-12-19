import { screen } from '@testing-library/react'
import { renderWithRouter } from '../test/renderWithRouter.tsx'
import LoginPage from './LoginPage.tsx'

describe('LoginPage', () => {
  it('shows the login heading and form', () => {
    renderWithRouter(<LoginPage />)
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
  })

  it('names the page in the browser tab', () => {
    renderWithRouter(<LoginPage />)
    expect(document.title).toBe('Login | Code Connect')
  })
})
