import { test } from '@playwright/test';
import { CheckboxesPage } from '../../pages/CheckboxesPage';

test.describe('Checkboxes - The Internet', () => {
  test('validates initial state and toggles the first checkbox', async ({ page }) => {
    const checkboxesPage = new CheckboxesPage(page);

    await checkboxesPage.goto();
    await checkboxesPage.expectInitialState();
    await checkboxesPage.toggleFirstCheckbox();

    await checkboxesPage.expectFirstCheckboxChecked();
  });
});
