import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';
import names from './data/tricky-last-names.json' with { type: 'json' };

test.describe('Прізвище в формі оформлення', () => {
  for (const { value, reason } of names) {
    test(`прізвище: ${reason}`, async ({
      page,
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      await inventoryPage.product('Sauce Labs Backpack').addToCart();
      await inventoryPage.header.openCart();
      await cartPage.checkout();

      await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));

      const overview = page
        .getByTestId('title')
        .filter({ hasText: 'Checkout: Overview' });
      await expect(checkoutPage.error.or(overview)).toBeVisible();

      if (value === '') {
        await expect(checkoutPage.error).toContainText('Last Name is required');
        await expect(page).toHaveURL(/checkout-step-one/);
      } else if (await checkoutPage.error.isVisible()) {
        await expect(checkoutPage.error).toContainText(/^Error: \S+/);
      } else {
        await expect(page).toHaveURL(/checkout-step-two/);
      }
    });
  }
});
