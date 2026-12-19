import { expect, test } from '@playwright/test'
import { open, pages } from './helpers.ts'

for (const { path, heading } of pages) {
  // 2.4.2 Page Titled
  test(`${path} has a title that describes the page`, async ({ page }) => {
    await open(page, path)
    await expect(page).toHaveTitle(new RegExp(heading, 'i'))
  })

  // 1.3.1 Info and Relationships: the ARIA spec makes everything inside a separator
  // presentational, so text placed there can be skipped by screen readers
  test(`${path} keeps readable text out of separators`, async ({ page }) => {
    await open(page, path)
    for (const separator of await page.getByRole('separator').all()) {
      await expect(separator).toHaveText('')
    }
  })
}
