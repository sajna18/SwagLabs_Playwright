const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');

test.describe('Inventory', () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('should display inventory when valid user logs in', async ({ page }) => {
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.inventoryList).toBeVisible();
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('should add item to cart when add button is clicked', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');

    await expect(inventoryPage.shoppingCartBadge).toHaveText('1');
  });

  test('should remove item from cart when remove button is clicked', async () => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.removeItemFromCart('sauce-labs-backpack');

    await expect(inventoryPage.shoppingCartBadge).toHaveCount(0);
  });

  test('should sort inventory by name descending when sort is selected', async () => {
    await inventoryPage.sortBy('za');

    await expect(inventoryPage.inventoryItemNames.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
  });
});
