import { expect, test } from '@playwright/test';

const AUTH_TIMEOUT = 30_000;

// 需以 NEXT_PUBLIC_AUTH_METHOD=email-password 启动，并预先用 scripts/seed-admin.ts 创建该管理员
const email = process.env.E2E_ADMIN_EMAIL;
const password = process.env.E2E_ADMIN_PASSWORD;

test.describe('管理员登录', () => {
  test.skip(!email || !password, '未配置 E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD');

  test('邮箱密码登录后进入后台', async ({ page }) => {
    await page.goto('/signin?callbackUrl=/admin');
    await page.locator('input[type="email"]').fill(email ?? '');
    await page.locator('input[type="password"]').fill(password ?? '');
    await page.locator('button[type="submit"]').click();

    await expect(page).toHaveURL(/\/admin\/[\w-]+/, {
      timeout: AUTH_TIMEOUT,
    });
  });

  test('错误密码停留在登录页并提示', async ({ page }) => {
    await page.goto('/signin');
    await page.locator('input[type="email"]').fill(email ?? '');
    await page.locator('input[type="password"]').fill('wrong-password-123');
    await page.locator('button[type="submit"]').click();

    await expect(page.locator('.bg-red-50')).toBeVisible({
      timeout: AUTH_TIMEOUT,
    });
    await expect(page).toHaveURL(/\/signin/);
  });
});
