import { screen } from '@testing-library/react'
import { renderWithRouter } from '../../test/renderWithRouter.tsx'
import TextLink from './TextLink.tsx'

describe('TextLink', () => {
  it('renders a link to the given destination', () => {
    renderWithRouter(<TextLink to="/recuperar-senha">Esqueci a senha</TextLink>)
    expect(
      screen.getByRole('link', { name: 'Esqueci a senha' }),
    ).toHaveAttribute('href', '/recuperar-senha')
  })
})
