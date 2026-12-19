import { expect, test } from '@playwright/test'
import { findClippedContent, open, pages } from './helpers.ts'

for (const { path } of pages) {
  // 1.4.10 Reflow: 320 CSS px wide equals 1280px at 400% zoom
  test(`${path} reflows at 320px without losing content`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await open(page, path)
    expect(await findClippedContent(page)).toEqual([])
  })

  // 1.4.4 Resize Text
  test(`${path} keeps content with text at 200%`, async ({ page }) => {
    await open(page, path)
    await page.addStyleTag({ content: 'html { font-size: 200% !important }' })
    expect(await findClippedContent(page)).toEqual([])
  })

  // 1.4.12 Text Spacing, with the values from the criterion
  test(`${path} keeps content with increased text spacing`, async ({ page }) => {
    await open(page, path)
    await page.addStyleTag({
      content: `* {
        line-height: 1.5 !important;
        letter-spacing: 0.12em !important;
        word-spacing: 0.16em !important;
      }
      p { margin-bottom: 2em !important }`,
    })
    expect(await findClippedContent(page)).toEqual([])
  })
}
