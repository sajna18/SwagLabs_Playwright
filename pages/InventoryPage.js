class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryList = page.locator('[data-test="inventory-list"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.inventoryItemNames = page.locator('[data-test="inventory-item-name"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async addItemToCart(itemName) {
    await this.page.locator(`[data-test="add-to-cart-${itemName}"]`).click();
  }

  async removeItemFromCart(itemName) {
    await this.page.locator(`[data-test="remove-${itemName}"]`).click();
  }

  async openCart() {
    await this.shoppingCartLink.click();
  }

  async sortBy(value) {
    await this.sortSelect.selectOption(value);
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = InventoryPage;
