import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { MemoryRouter } from 'react-router'

/** Renders components that contain router links. */
export function renderWithRouter(ui: ReactElement) {
  return render(ui, { wrapper: MemoryRouter })
}
