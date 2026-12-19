import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SocialButton from './SocialButton.tsx'

const github = {
  label: 'Github',
  logoSrc: '/github.png',
  logoWidth: 33,
  logoHeight: 32,
}

describe('SocialButton', () => {
  it('renders the provider name', () => {
    render(<SocialButton {...github} />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
  })

  it('reserves the space of the logo', () => {
    const { container } = render(<SocialButton {...github} />)
    const logo = container.querySelector('img')
    expect(logo).toHaveAttribute('src', '/github.png')
    expect(logo).toHaveAttribute('width', '33')
    expect(logo).toHaveAttribute('height', '32')
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<SocialButton {...github} onClick={onClick} />)
    await userEvent.click(screen.getByRole('button', { name: 'Github' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
