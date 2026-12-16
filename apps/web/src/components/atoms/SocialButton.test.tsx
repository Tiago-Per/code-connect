import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SocialButton from './SocialButton.tsx'

describe('SocialButton', () => {
  it('renders the provider name', () => {
    render(<SocialButton label="Github" logoSrc="/github.png" />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<SocialButton label="Github" logoSrc="/github.png" onClick={onClick} />)
    await userEvent.click(screen.getByRole('button', { name: 'Github' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
