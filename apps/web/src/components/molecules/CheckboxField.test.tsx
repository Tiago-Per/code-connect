import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CheckboxField from './CheckboxField.tsx'

describe('CheckboxField', () => {
  it('toggles when its label is clicked', async () => {
    render(<CheckboxField label="Lembrar-me" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
    await userEvent.click(screen.getByText('Lembrar-me'))
    expect(checkbox).toBeChecked()
  })
})
