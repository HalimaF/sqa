import { Page, Locator } from '@playwright/test';

/** Admin module: System Users list and Add User form. */
export class AdminPage {
  readonly usernameFilter: Locator;
  readonly searchButton: Locator;
  readonly recordsHeader: Locator;
  readonly tableRows: Locator;
  readonly usernameCells: Locator;
  readonly addUserUsername: Locator;

  constructor(private readonly page: Page) {
    this.usernameFilter = page.locator('.oxd-table-filter .oxd-input-group').filter({ hasText: 'Username' }).locator('input');
    this.searchButton = page.locator('button[type="submit"]');
    this.recordsHeader = page.locator('.orangehrm-horizontal-padding span.oxd-text');
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');
    this.usernameCells = this.tableRows.locator('.oxd-table-cell:nth-child(2)');
    this.addUserUsername = page.locator('.oxd-input-group')
      .filter({ has: page.locator('label', { hasText: /^Username$/ }) })
      .locator('input');
  }

  async openUsers() {
    await this.page.goto('/web/index.php/admin/viewSystemUsers');
    await this.usernameFilter.waitFor();
  }

  async searchUser(username: string) {
    await this.usernameFilter.fill(username);
    await this.searchButton.click();
  }

  async openAddUser() {
    await this.openUsers();
    await this.page.getByRole('button', { name: 'Add' }).click();
    await this.page.waitForURL(/admin\/saveSystemUser/);
    await this.page.getByRole('heading', { name: 'Add User' }).waitFor({ timeout: 30_000 });
    await this.addUserUsername.waitFor({ timeout: 30_000 });
  }

  errorFor(input: Locator): Locator {
    return input.locator('xpath=ancestor::div[contains(@class,"oxd-input-group")][1]')
      .locator('.oxd-input-field-error-message');
  }
}
