import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Input from './Input.tsx'

describe('Input', () => {
  it('renders with its placeholder', () => {
    render(<Input placeholder="usuario123" />)
    expect(screen.getByPlaceholderText('usuario123')).toBeInTheDocument()
  })

  it('accepts typing', async () => {
    render(<Input aria-label="Usuário" />)
    const input = screen.getByRole('textbox', { name: 'Usuário' })
    await userEvent.type(input, 'tiago')
    expect(input).toHaveValue('tiago')
  })
})
