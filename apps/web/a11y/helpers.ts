import type { Page } from '@playwright/test'

export const pages = [
  { path: '/login', heading: 'Login' },
  { path: '/cadastro', heading: 'Cadastro' },
]

export async function open(page: Page, path: string) {
  await page.goto(path)
  await page.getByRole('heading', { level: 1 }).waitFor()
  await page.evaluate(() => document.fonts.ready)
}

/** Text and controls that end up outside the viewport or cut off by their own box. */
export function findClippedContent(page: Page) {
  return page.evaluate(() => {
    const selector = 'h1, p, label, a, button, input, [role="separator"]'
    const viewport = document.documentElement.clientWidth
    return [...document.querySelectorAll<HTMLElement>(selector)]
      .filter((element) => {
        const { left, right } = element.getBoundingClientRect()
        const outside = left < -1 || right > viewport + 1
        const cut =
          element.tagName !== 'INPUT' &&
          element.clientWidth > 0 &&
          element.scrollWidth > element.clientWidth + 1
        return outside || cut
      })
      .map((element) => element.outerHTML.slice(0, 100))
  })
}
