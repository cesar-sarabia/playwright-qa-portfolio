import { test } from '@playwright/test';
import { users } from '../../fixtures/test-data';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login - The Internet', () => {
  test('logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.validLogin.username, users.validLogin.password);

    await loginPage.expectMessage('You logged into a secure area!');
  });

  test('shows an error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.invalidLogin.username, users.invalidLogin.password);

    await loginPage.expectMessage('Your username is invalid!');
  });
});
