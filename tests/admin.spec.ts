import { test, expect } from '../fixtures/fixtures';
import users from '../test-data/users.json';
import messages from '../test-data/messages.json';

test.describe('Admin - System Users Search', () => {
  test.beforeEach(async ({ loggedIn, adminPage }) => {
    await adminPage.openUsers();
  });

  // ---------- Positive ----------
  test('TC_10_Admin_SearchUser_Valid', async ({ adminPage }) => {
    await adminPage.searchUser(users.existingSystemUser);
    await expect(adminPage.recordsHeader).toContainText(/Record(s)? Found/);
    await expect(adminPage.usernameCells).toHaveText([users.existingSystemUser]);
  });

  // ---------- Negative ----------
  test('TC_19_Admin_SearchUser_NotFound', async ({ page, adminPage }) => {
    await adminPage.searchUser(users.nonExistingSystemUser);
    await expect(page.getByText(messages.noRecords).first()).toBeVisible();
    await expect(adminPage.tableRows).toHaveCount(0);
  });
});
