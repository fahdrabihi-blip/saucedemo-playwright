const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { USERS } = require('../utils/credentials');

test.describe('Checkout - Complete Purchase Flow', () => {
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  test('should complete a full purchase flow (E2E)', async ({ page }) => {
    // Step 1 - Add products to cart
    await inventoryPage.addProductToCartByName('Sauce Labs Backpack');
    await inventoryPage.addProductToCartByName('Sauce Labs Bike Light');
    expect(await inventoryPage.getCartCount()).toBe(2);

    // Step 2 - Go to cart
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart/);
    expect(await cartPage.getCartItemCount()).toBe(2);

    // Step 3 - Checkout
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one/);

    // Step 4 - Fill shipping info
    await checkoutPage.fillShippingInfo('Jean', 'Dupont', '75001');
    await expect(page).toHaveURL(/.*checkout-step-two/);

    // Step 5 - Verify order summary
    const total = await checkoutPage.getTotal();
    expect(total).toContain('$');

    // Step 6 - Finish order
    await checkoutPage.finishOrder();
    await expect(page).toHaveURL(/.*checkout-complete/);

    // Step 7 - Confirm order
    expect(await checkoutPage.isOrderConfirmed()).toBeTruthy();
    const confirmation = await checkoutPage.getConfirmationMessage();
    expect(confirmation).toContain('Thank you for your order');
  });

  test('should show error when checkout info is missing', async ({ page }) => {
    await inventoryPage.addProductToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    // Try to continue without filling anything
    await page.locator('[data-test="continue"]').click();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('First Name is required');
  });

  test('should be able to cancel checkout and return to cart', async ({ page }) => {
    await inventoryPage.addProductToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/.*cart/);
  });

  test('should remove item from cart before checkout', async () => {
    await inventoryPage.addProductToCartByName('Sauce Labs Backpack');
    await inventoryPage.addProductToCartByName('Sauce Labs Bike Light');
    await inventoryPage.goToCart();

    await cartPage.removeItemByName('Sauce Labs Backpack');
    expect(await cartPage.getCartItemCount()).toBe(1);

    const remainingItems = await cartPage.getItemNames();
    expect(remainingItems).toContain('Sauce Labs Bike Light');
  });

  test('should continue shopping from cart', async ({ page }) => {
    await inventoryPage.addProductToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    await cartPage.continueShopping();
    await expect(page).toHaveURL(/.*inventory/);
  });
});
