import { expect, Locator, Page } from '@playwright/test';

export class DynamicLoadingPage {
  readonly page: Page;
  readonly startButton: Locator;
  readonly finishMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.finishMessage = page.locator('#finish');
  }

  async gotoExampleOne() {
    await this.page.goto('/dynamic_loading/1');
  }

  async startLoading() {
    await this.startButton.click();
  }

  async expectLoadedMessage() {
    await expect(this.finishMessage).toHaveText('Hello World!', { timeout: 10000 });
  }
}
