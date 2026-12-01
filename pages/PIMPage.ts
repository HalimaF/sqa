import { Page, Locator } from '@playwright/test';

/** PIM module: Add Employee form. */
export class PIMPage {
  readonly firstName: Locator;
  readonly middleName: Locator;
  readonly lastName: Locator;
  readonly employeeId: Locator;
  readonly saveButton: Locator;
  readonly toast: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.locator('input[name="firstName"]');
    this.middleName = page.locator('input[name="middleName"]');
    this.lastName = page.locator('input[name="lastName"]');
    this.employeeId = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
    this.saveButton = page.locator('button[type="submit"]');
    this.toast = page.locator('.oxd-toast');
  }

  async openAddEmployee() {
    await this.page.goto('/web/index.php/pim/addEmployee');
    await this.firstName.waitFor();
  }

  /** Error message shown under the input group that contains `input`. */
  errorFor(input: Locator): Locator {
    return input.locator('xpath=ancestor::div[contains(@class,"oxd-input-group")][1]')
      .locator('.oxd-input-field-error-message');
  }

  async fillName(first: string, middle: string, last: string) {
    await this.firstName.fill(first);
    await this.middleName.fill(middle);
    await this.lastName.fill(last);
  }

  async setEmployeeId(id: string) {
    await this.employeeId.fill(id);
  }

  async save() {
    await this.saveButton.click();
  }
}
