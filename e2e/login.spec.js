import { test, expect } from '@playwright/test'

test('user logs in and is redirected to dashboard', async ({ page }) => {
  await page.goto('/')

  await page.fill('input[type="email"]', 'test@example.com')
  await page.fill('input[type="password"]', 'password123')

  await page.click('button:text("Login")')

  // verify navigation
  await expect(page).toHaveURL('/dashboard')

  // verify dashboard loaded
  await expect(
    page.getByTestId('dashboard-heading')
  ).toBeVisible()
})