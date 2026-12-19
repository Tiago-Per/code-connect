import { render, screen } from '@testing-library/react'
import BrandLogo from './BrandLogo.tsx'

describe('BrandLogo', () => {
  it('names the brand', () => {
    render(<BrandLogo />)
    expect(screen.getByRole('img', { name: 'Code Connect' })).toHaveAttribute(
      'src',
      '/logo.svg',
    )
  })
})
