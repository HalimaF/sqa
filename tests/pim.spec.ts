import { test, expect } from '../fixtures/fixtures';
import data from '../test-data/employees.json';
import messages from '../test-data/messages.json';
import { uniqueSuffix } from '../utils/helpers';

test.describe('PIM - Add Employee', () => {
  test.beforeEach(async ({ loggedIn, pimPage }) => {
    await pimPage.openAddEmployee();
  });

  // ---------- Positive ----------
  test('TC_09_PIM_AddEmployee_Valid', async ({ page, pimPage }) => {
    const emp = data.validEmployee;
    await pimPage.fillName(emp.firstName, emp.middleName, `${emp.lastName}${uniqueSuffix()}`);
    await pimPage.save();
    await expect(pimPage.toast).toContainText(messages.saved);
    await expect(page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);
  });

  // ---------- Negative ----------
  test('TC_17_PIM_AddEmployee_EmptyFirstName', async ({ page, pimPage }) => {
    await pimPage.lastName.fill(data.validEmployee.lastName);
    await pimPage.save();
    await expect(pimPage.errorFor(pimPage.firstName)).toHaveText(messages.required);
    await expect(page).toHaveURL(/pim\/addEmployee/);
  });

  test('TC_18_PIM_AddEmployee_EmptyLastName', async ({ page, pimPage }) => {
    await pimPage.firstName.fill(data.validEmployee.firstName);
    await pimPage.save();
    await expect(pimPage.errorFor(pimPage.lastName)).toHaveText(messages.required);
    await expect(page).toHaveURL(/pim\/addEmployee/);
  });
});
