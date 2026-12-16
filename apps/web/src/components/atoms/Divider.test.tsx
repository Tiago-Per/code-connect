import { render, screen } from '@testing-library/react'
import Divider from './Divider.tsx'

describe('Divider', () => {
  it('renders a separator with its text', () => {
    render(<Divider>ou entre com outras contas</Divider>)
    expect(screen.getByRole('separator')).toHaveTextContent(
      'ou entre com outras contas',
    )
  })
})
