/**
 * Page Object Model - Cart Page
 * URL: https://www.saucedemo.com/cart.html
 */
class CartPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getItemNames() {
    return await this.itemNames.allTextContents();
  }

  async removeItemByName(itemName) {
    const item = this.page.locator('.cart_item', {
      has: this.page.locator('.inventory_item_name', { hasText: itemName }),
    });
    await item.locator('button').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

module.exports = { CartPage };
