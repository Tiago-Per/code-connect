import { render } from '@testing-library/react'
import ChainLogo from './ChainLogo.tsx'

describe('ChainLogo', () => {
  it('renders the decorative symbol hidden from assistive tech', () => {
    const { container } = render(<ChainLogo />)
    const image = container.querySelector('img')
    expect(image).toHaveAttribute('src', '/symbol.svg')
    expect(image).toHaveAttribute('aria-hidden', 'true')
  })
})
