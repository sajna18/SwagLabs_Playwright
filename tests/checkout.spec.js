const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const CheckoutCompletePage = require('../pages/CheckoutCompletePage');

test.describe('Checkout', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;
  let checkoutCompletePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    checkoutCompletePage = new CheckoutCompletePage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('should show checkout step one when cart checkout is clicked', async ({ page }) => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.firstNameInput).toBeVisible();
  });

  test('should show error when checkout information is missing', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
  });

  test('should complete checkout when valid information is entered', async ({ page }) => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.enterInformation('Jasmine', 'Tester', '12345');
    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('should show order confirmation when checkout is completed', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.enterInformation('Jasmine', 'Tester', '12345');
    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(checkoutCompletePage.completeText).toContainText('Your order has been dispatched');
  });
});
