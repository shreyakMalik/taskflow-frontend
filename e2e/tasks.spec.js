import { test, expect } from '@playwright/test'

test('user can create a task and see it in task list', async ({ page }) => {
  await page.goto('/tasks')

  await page.click('text=Create Task')

  await page.fill('[data-testid="task-input"]', 'Learn Playwright')

  await page.click('button:text("Add Task")')

  await expect(page).toHaveURL('/tasks')

  await expect(page.getByText('Learn Playwright')).toBeVisible()
})