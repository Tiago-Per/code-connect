import { render, screen } from '@testing-library/react'
import AuthTemplate from './AuthTemplate.tsx'

describe('AuthTemplate', () => {
  it('renders the heading, banner and its children', () => {
    render(
      <AuthTemplate
        banner={{ src: '/banner.png', alt: 'Banner de teste' }}
        title="Login"
        subtitle="Boas-vindas!"
      >
        <p>conteúdo</p>
      </AuthTemplate>,
    )
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas!')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Banner de teste' })).toHaveAttribute(
      'src',
      '/banner.png',
    )
    expect(screen.getByRole('img', { name: 'Banner de teste' })).toHaveAttribute(
      'fetchpriority',
      'high',
    )
    expect(
      screen.getByRole('img', { name: 'Code Connect' }),
    ).toBeInTheDocument()
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
  })
})
