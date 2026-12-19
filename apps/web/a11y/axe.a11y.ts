import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { open, pages } from './helpers.ts'

// Levels A and AA, up to WCAG 2.2
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

for (const { path } of pages) {
  test(`${path} has no WCAG A/AA violations detected by axe`, async ({ page }, testInfo) => {
    await open(page, path)
    const { violations, incomplete } = await new AxeBuilder({ page })
      .withTags(tags)
      .analyze()

    // "incomplete" = axe could not decide; these need a manual check
    await testInfo.attach('axe-results.json', {
      body: JSON.stringify({ violations, incomplete }, null, 2),
      contentType: 'application/json',
    })

    const summary = violations.map(({ id, impact, help, nodes }) => ({
      id,
      impact,
      help,
      targets: nodes.map((node) => node.target.join(' ')),
    }))
    expect(summary).toEqual([])
  })
}
