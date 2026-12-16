import { render, screen } from '@testing-library/react'
import Label from './Label.tsx'

describe('Label', () => {
  it('renders its text and is bound to the control it points to', () => {
    render(
      <>
        <Label htmlFor="name">Nome</Label>
        <input id="name" />
      </>,
    )
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
  })
})
