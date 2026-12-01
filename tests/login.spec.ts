import { test, expect } from '../fixtures/fixtures';
import { env } from '../config/env';
import users from '../test-data/users.json';
import messages from '../test-data/messages.json';

test.describe('Login & Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  // ---------- Positive ----------
  test('TC_01_Login_Valid', async ({ page, loginPage, dashboardPage }) => {
    await loginPage.login(env.username, env.password);
    await expect(page).toHaveURL(/dashboard\/index/);
    await expect(dashboardPage.pageTitle).toHaveText('Dashboard');
  });

  test('TC_02_Login_EnterKey', async ({ page, loginPage, dashboardPage }) => {
    await loginPage.username.fill(env.username);
    await loginPage.password.fill(env.password);
    await loginPage.password.press('Enter');
    await expect(page).toHaveURL(/dashboard\/index/);
    await expect(dashboardPage.pageTitle).toHaveText('Dashboard');
  });

  test('TC_03_Logout_Valid', async ({ page, loginPage, dashboardPage }) => {
    await loginPage.login(env.username, env.password);
    await expect(page).toHaveURL(/dashboard/);
    await dashboardPage.logout();
    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC_04_ForgotPassword_Navigate', async ({ page, loginPage }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/requestPasswordResetCode/);
    await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
  });

  // ---------- Negative ----------
  test('TC_11_Login_InvalidPassword', async ({ page, loginPage }) => {
    await loginPage.login(users.invalidPassword.username, users.invalidPassword.password);
    await expect(loginPage.alertMessage).toHaveText(messages.invalidCredentials);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_12_Login_InvalidUsername', async ({ loginPage }) => {
    await loginPage.login(users.invalidUsername.username, users.invalidUsername.password);
    await expect(loginPage.alertMessage).toHaveText(messages.invalidCredentials);
  });

  test('TC_13_Login_EmptyUsername', async ({ page, loginPage }) => {
    await loginPage.login(users.emptyUsername.username, users.emptyUsername.password);
    await expect(loginPage.fieldErrors).toHaveCount(1);
    await expect(loginPage.fieldErrors.first()).toHaveText(messages.required);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_14_Login_EmptyPassword', async ({ page, loginPage }) => {
    await loginPage.login(users.emptyPassword.username, users.emptyPassword.password);
    await expect(loginPage.fieldErrors).toHaveCount(1);
    await expect(loginPage.fieldErrors.first()).toHaveText(messages.required);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_15_Login_BothEmpty', async ({ page, loginPage }) => {
    await loginPage.loginButton.click();
    await expect(loginPage.fieldErrors).toHaveText([messages.required, messages.required]);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC_16_Access_Dashboard_WithoutLogin', async ({ page, dashboardPage }) => {
    await page.context().clearCookies();
    await dashboardPage.open();
    await expect(page).toHaveURL(/auth\/login/);
  });
});
