import { test } from '@playwright/test';
import { DynamicLoadingPage } from '../../pages/DynamicLoadingPage';

test.describe('Dynamic loading - The Internet', () => {
  test('waits for async content before validating the result', async ({ page }) => {
    const dynamicLoadingPage = new DynamicLoadingPage(page);

    await dynamicLoadingPage.gotoExampleOne();
    await dynamicLoadingPage.startLoading();

    await dynamicLoadingPage.expectLoadedMessage();
  });
});
