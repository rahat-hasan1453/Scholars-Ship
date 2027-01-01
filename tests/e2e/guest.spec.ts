import { expect, installFakeBackend, test } from './fixtures';

test.describe('Guest mode', () => {
  test('a signed-out visitor browses without a redirect; personal tabs ask to log in', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the sidebar is collapsed on mobile');
    await installFakeBackend(page);
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/\/$/);

    await page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Pipeline' }).click();
    const dialog = page.getByRole('dialog', { name: 'Log in to continue' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/login');

    await dialog.getByRole('button', { name: 'Keep browsing' }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/$/);
  });

  test('the login page offers to continue as a guest', async ({ page }) => {
    await installFakeBackend(page);
    await page.goto('/login');
    await page.getByRole('link', { name: 'Continue as guest' }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
