import { Page, Locator } from '@playwright/test';

/** Top bar + left side menu, shared by every page after login. */
export class DashboardPage {
  readonly pageTitle: Locator;
  readonly userDropdown: Locator;
  readonly menuSearch: Locator;
  readonly menuItems: Locator;

  constructor(private readonly page: Page) {
    this.pageTitle = page.locator('.oxd-topbar-header-breadcrumb h6').first();
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.menuSearch = page.locator('aside input[placeholder="Search"]');
    this.menuItems = page.locator('.oxd-main-menu-item');
  }

  async open() {
    await this.page.goto('/web/index.php/dashboard/index');
  }

  async goToMenu(name: string) {
    await this.menuItems.filter({ hasText: name }).first().click();
  }

  async searchMenu(text: string) {
    await this.menuSearch.fill(text);
  }

  async logout() {
    await this.userDropdown.click();
    await this.page.getByRole('menuitem', { name: 'Logout' }).click();
  }
}
