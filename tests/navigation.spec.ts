import { test, expect } from '../fixtures/fixtures';
import data from '../test-data/employees.json';

test.describe('Navigation & Menu Search', () => {
  test.beforeEach(async ({ loggedIn }) => {});

  // ---------- Positive ----------
  test('TC_05_Nav_PIM', async ({ page, dashboardPage }) => {
    await dashboardPage.goToMenu('PIM');
    await expect(page).toHaveURL(/pim\/viewEmployeeList/);
    await expect(dashboardPage.pageTitle).toHaveText('PIM');
  });

  test('TC_06_Nav_Admin', async ({ page, dashboardPage }) => {
    await dashboardPage.goToMenu('Admin');
    await expect(page).toHaveURL(/admin\/viewSystemUsers/);
    await expect(dashboardPage.pageTitle).toHaveText('Admin');
  });

  test('TC_07_Nav_Leave', async ({ page, dashboardPage }) => {
    await dashboardPage.goToMenu('Leave');
    await expect(page).toHaveURL(/leave\//);
    await expect(dashboardPage.pageTitle).toHaveText('Leave');
  });

  test('TC_08_MenuSearch_Valid', async ({ dashboardPage }) => {
    await dashboardPage.searchMenu(data.menu.searchKeyword);
    await expect(dashboardPage.menuItems).toHaveCount(1);
    await expect(dashboardPage.menuItems.first()).toHaveText('Admin');
  });

  // ---------- Negative ----------
  test('TC_20_MenuSearch_NoMatch', async ({ dashboardPage }) => {
    await dashboardPage.searchMenu(data.menu.noMatchKeyword);
    await expect(dashboardPage.menuItems).toHaveCount(0);
  });
});
