import { render, screen } from '@testing-library/react'
import Divider from './Divider.tsx'

describe('Divider', () => {
  it('keeps its text readable, outside any separator', () => {
    render(<Divider>ou entre com outras contas</Divider>)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.queryByRole('separator')).not.toBeInTheDocument()
  })
})
