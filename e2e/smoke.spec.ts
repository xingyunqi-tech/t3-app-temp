import { expect, test } from '@playwright/test';

const modulePaths = [
  '/lucky-wheel',
  '/soulscope',
  '/battery-swap',
  '/sim-card',
];

test.describe('页面可访问', () => {
  test('首页跳转到默认模块', async ({ page }) => {
    await page.goto('/');
    await expect(page).not.toHaveURL(/\/$/);
  });

  for (const path of modulePaths) {
    test(`${path} 正常渲染`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBeLessThan(400);
      await expect(page.locator('body')).not.toBeEmpty();
    });
  }

  test('未登录访问后台跳转到登录页', async ({ request }) => {
    const response = await request.get('/admin', { maxRedirects: 0 });
    expect(response.status()).toBe(307);
    expect(response.headers().location).toMatch(/\/signin\?callbackUrl=/);
  });
});
