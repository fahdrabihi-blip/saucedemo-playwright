/**
 * Page Object Model - Checkout Pages (step 1, step 2, complete)
 * URLs:
 *   /checkout-step-one.html
 *   /checkout-step-two.html
 *   /checkout-complete.html
 */
class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Step 1 - Information
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Step 2 - Overview
    this.summaryItems = page.locator('.cart_item');
    this.summaryTotal = page.locator('.summary_total_label');
    this.summarySubtotal = page.locator('.summary_subtotal_label');
    this.summaryTax = page.locator('.summary_tax_label');
    this.finishButton = page.locator('[data-test="finish"]');

    // Step 3 - Complete
    this.confirmationHeader = page.locator('.complete-header');
    this.confirmationText = page.locator('.complete-text');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async fillShippingInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async getTotal() {
    return await this.summaryTotal.textContent();
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async getConfirmationMessage() {
    return await this.confirmationHeader.textContent();
  }

  async isOrderConfirmed() {
    return await this.confirmationHeader.isVisible();
  }

  async backToHome() {
    await this.backHomeButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}

module.exports = { CheckoutPage };
