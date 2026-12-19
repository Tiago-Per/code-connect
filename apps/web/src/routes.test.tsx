import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './routes.tsx'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

describe('routes', () => {
  it('redirects unknown paths to the login page', async () => {
    renderAt('/')
    expect(
      await screen.findByRole('heading', { name: 'Login' }),
    ).toBeInTheDocument()
  })

  it('moves between login and sign up through the links', async () => {
    renderAt('/login')
    await userEvent.click(
      screen.getByRole('link', { name: 'Crie seu cadastro!' }),
    )
    expect(
      await screen.findByRole('heading', { name: 'Cadastro' }),
    ).toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: 'Faça seu login!' }))
    expect(
      await screen.findByRole('heading', { name: 'Login' }),
    ).toBeInTheDocument()
  })
})
