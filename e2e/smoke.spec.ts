import { expect, test } from '@playwright/test'

test('loads the app at /', async ({ page }) => {
  const errors: Error[] = []
  page.on('pageerror', (error) => errors.push(error))

  await page.goto('/')

  await expect(page).toHaveTitle('StupCard Creator')
  await expect(page.locator('#app main')).toBeAttached()
  expect(errors).toEqual([])
})
