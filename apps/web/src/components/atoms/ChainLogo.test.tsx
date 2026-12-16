import { render } from '@testing-library/react'
import ChainLogo from './ChainLogo.tsx'

describe('ChainLogo', () => {
  it('renders a decorative svg hidden from assistive tech', () => {
    const { container } = render(<ChainLogo />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })
})
