import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormField from './FormField.tsx'

describe('FormField', () => {
  it('renders an input labelled by its label', () => {
    render(<FormField label="Senha" type="password" />)
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
  })

  it('accepts typing', async () => {
    render(<FormField label="Email ou usuário" />)
    const input = screen.getByLabelText('Email ou usuário')
    await userEvent.type(input, 'usuario123')
    expect(input).toHaveValue('usuario123')
  })
})
