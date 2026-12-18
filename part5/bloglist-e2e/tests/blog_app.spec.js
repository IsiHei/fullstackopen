const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: { username: 'testuser', name: 'Test User', password: 'salainen' }
    })

    await page.goto('/')
  })

  test('login form is shown', async ({ page }) => {
    await page.getByRole('link', { name: 'login' }).click()

    await expect(page.getByText('Log in to application')).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'testuser', 'salainen')

      await expect(page.getByText('Test User logged in')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'testuser', 'wrong')

      await expect(page.getByText('invalid username or password')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'testuser', 'salainen')
      await createBlog(page, 'Playwright is fun', 'Anna', 'http://example.com/playwright')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Second blog', 'Bob', 'http://example.com/second')

      await expect(page.getByRole('link', { name: 'Second blog Bob' })).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await page.getByRole('link', { name: 'Playwright is fun Anna' }).click()
      await expect(page.getByText('likes 0')).toBeVisible()

      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
      await expect(page.getByText('added by Test User')).toBeVisible()
    })

    test('a blog can be deleted', async ({ page }) => {
      await page.getByRole('link', { name: 'Playwright is fun Anna' }).click()

      page.on('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'delete' }).click()

      await expect(page.getByText('Playwright is fun was removed')).toBeVisible()
      await expect(page.getByRole('link', { name: 'Playwright is fun Anna' })).not.toBeVisible()
    })
  })
})
