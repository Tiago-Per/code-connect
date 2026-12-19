import { expect, test } from '@playwright/test'
import { open, pages } from './helpers.ts'

for (const { path } of pages) {
  // 2.1.1 Keyboard, 2.4.3 Focus Order, 2.4.7 Focus Visible
  test(`${path} reaches every control by keyboard, in order, with visible focus`, async ({ page }) => {
    await open(page, path)
    const controls = page.locator('a[href], button, input')
    const count = await controls.count()
    expect(count).toBeGreaterThan(0)

    for (let index = 0; index < count; index++) {
      await page.keyboard.press('Tab')
      const control = controls.nth(index)
      await expect(control).toBeFocused()
      const outline = await control.evaluate((element) => {
        const { outlineStyle, outlineWidth } = getComputedStyle(element)
        return { style: outlineStyle, width: parseFloat(outlineWidth) }
      })
      const html = await control.evaluate((element) => element.outerHTML.slice(0, 100))
      expect.soft(outline.style, html).not.toBe('none')
      expect.soft(outline.width, html).toBeGreaterThan(0)
    }
  })
}
