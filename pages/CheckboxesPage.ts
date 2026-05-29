import { expect, Locator, Page } from '@playwright/test';

export class CheckboxesPage {
  readonly page: Page;
  readonly checkboxes: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkboxes = page.locator('input[type="checkbox"]');
  }

  async goto() {
    await this.page.goto('/checkboxes');
  }

  async expectInitialState() {
    await expect(this.checkboxes.nth(0)).not.toBeChecked();
    await expect(this.checkboxes.nth(1)).toBeChecked();
  }

  async toggleFirstCheckbox() {
    await this.checkboxes.nth(0).check();
  }

  async expectFirstCheckboxChecked() {
    await expect(this.checkboxes.nth(0)).toBeChecked();
  }
}
