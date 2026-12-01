import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PIMPage } from '../pages/PIMPage';
import { AdminPage } from '../pages/AdminPage';
import { env } from '../config/env';

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  pimPage: PIMPage;
  adminPage: AdminPage;
  loggedIn: void; // request this fixture in a test to start already logged in
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  pimPage: async ({ page }, use) => use(new PIMPage(page)),
  adminPage: async ({ page }, use) => use(new AdminPage(page)),

  loggedIn: async ({ page, loginPage }, use) => {
    await loginPage.open();
    await loginPage.login(env.username, env.password);
    await expect(page).toHaveURL(/dashboard/);
    await use();
  },
});

export { expect };
