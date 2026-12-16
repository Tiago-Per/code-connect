import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SocialLogin from './SocialLogin.tsx'

describe('SocialLogin', () => {
  it('offers Github and Gmail', () => {
    render(<SocialLogin />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Gmail' })).toBeInTheDocument()
  })

  it('reports the chosen provider', async () => {
    const onSelect = vi.fn()
    render(<SocialLogin onSelect={onSelect} />)
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onSelect).toHaveBeenCalledWith('google')
  })
})
