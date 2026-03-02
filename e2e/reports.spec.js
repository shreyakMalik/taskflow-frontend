import { test, expect } from '@playwright/test'

test('reports reflect task completion status', async ({ page }) => {
  // Login
  await page.goto('/login')
  await page.fill('input[type="email"]', 'test@example.com')
  await page.fill('input[type="password"]', 'password123')
  await page.click('button:text("Login")')

  // Create task
  await page.goto('/tasks/create')
  await page.fill('[data-testid="task-input"]', 'Report Test Task')
  await page.click('button:text("Add Task")')

  // Complete task
  await page.click('button:text("Complete")')

  // Go to reports
  await page.goto('/reports')

  // Assert report sections are visible
  await expect(page.getByText('Total Tasks')).toBeVisible()
  await expect(page.getByText('Completed')).toBeVisible()
  await expect(page.getByText('Pending')).toBeVisible()

  // Assert values within correct cards (context-aware)
  await expect(
    page.locator('.card', { hasText: 'Total Tasks' })
  ).toContainText('1')

  await expect(
    page.locator('.card', { hasText: 'Completed' })
  ).toContainText('1')

  await expect(
    page.locator('.card', { hasText: 'Completion' })
  ).toContainText('100%')
})