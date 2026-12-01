import { test, expect } from '../fixtures/fixtures';
import data from '../test-data/employees.json';
import messages from '../test-data/messages.json';
import { stringOfLength, numericIdOfLength } from '../utils/helpers';

const { nameMaxLength, employeeIdMaxLength, usernameMinLength } = data.limits;

test.describe('Boundary Value Analysis', () => {
  test.beforeEach(async ({ loggedIn }) => {});

  test('TC_21_BVA_FirstName_Max30', async ({ pimPage }) => {
    await pimPage.openAddEmployee();
    const name = stringOfLength(nameMaxLength);
    await pimPage.firstName.fill(name);
    await pimPage.save(); // Last Name is empty: its error proves validation ran, and nothing is saved
    await expect(pimPage.errorFor(pimPage.lastName)).toHaveText(messages.required);
    await expect(pimPage.errorFor(pimPage.firstName)).toHaveCount(0);
    await expect(pimPage.firstName).toHaveValue(name);
  });

  test('TC_22_BVA_FirstName_31', async ({ pimPage }) => {
    await pimPage.openAddEmployee();
    await pimPage.firstName.fill(stringOfLength(nameMaxLength + 1));
    await pimPage.lastName.click();
    await expect(pimPage.errorFor(pimPage.firstName)).toHaveText(messages.nameTooLong);
  });

  test('TC_23_BVA_EmployeeId_Max10', async ({ pimPage }) => {
    await pimPage.openAddEmployee();
    const id = numericIdOfLength(employeeIdMaxLength);
    await pimPage.setEmployeeId(id);
    await pimPage.save(); // names are empty: their errors prove validation ran, and nothing is saved
    await expect(pimPage.errorFor(pimPage.firstName)).toHaveText(messages.required);
    await expect(pimPage.errorFor(pimPage.employeeId)).toHaveCount(0);
    await expect(pimPage.employeeId).toHaveValue(id);
  });

  test('TC_24_BVA_EmployeeId_11', async ({ pimPage }) => {
    await pimPage.openAddEmployee();
    await pimPage.setEmployeeId(numericIdOfLength(employeeIdMaxLength + 1));
    await pimPage.firstName.click();
    await expect(pimPage.errorFor(pimPage.employeeId)).toHaveText(messages.employeeIdTooLong);
  });

  test('TC_25_BVA_Username_Min4', async ({ adminPage }) => {
    await adminPage.openAddUser();
    await adminPage.addUserUsername.fill(stringOfLength(usernameMinLength - 1, 'u'));
    await adminPage.addUserUsername.blur();
    await expect(adminPage.errorFor(adminPage.addUserUsername)).toHaveText(messages.usernameTooShort);
  });
});
