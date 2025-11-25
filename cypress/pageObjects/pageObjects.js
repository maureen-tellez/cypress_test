
export class InventoryPage {
  visit() {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
  }

  addItemToCart(itemName) {
    cy.contains(itemName).parent().find('button').click();
  }

  removeItemFromCart(itemName) {
    cy.contains(itemName).parent().find('button').click();
  }

  goToCart() {
    cy.get('.shopping_cart_link').click();
  }

  sortBy(sortOption) {
    cy.get('[data-test="product-sort-container"]').select(sortOption);
  }

  getProductCount() {
    return cy.get('.inventory_item').its('length');
  }


  isItemVisible(itemName) {
    return cy.contains(itemName).should('be.visible');
  }
}

export class CartPage {
  checkoutItems() {
    cy.get('[data-test="checkout"]').click();
  }

  getContinueShopping() {
    cy.get('[data-test="continue-shopping"]').click();
  }

  getCartItems() {
    return cy.get('.cart_item').its('length');
  }

  removeItem(itemName) {
    cy.contains('.cart_item', itemName)
      .find('button')
      .contains('Remove')
      .click();
  }

  getCartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]');
  }
}


export class CheckoutInformationPage {


  fillUserInfo(firstName, lastName, postalCode) {
    cy.get('[data-test="firstName"]').type(firstName);
    cy.get('[data-test="lastName"]').type(lastName);
    cy.get('[data-test="postalCode"]').type(postalCode);
  }

  continueCheckout() {
    cy.get('[data-test="continue"]').click();
  }

  getContinueButton() {
    return cy.get('[data-test="continue"]');
  }

  getErrorMessage() {
  return cy.get('[data-test="error"]');
}

}

export class CheckoutOverviewPage {

  getItemList() {
    return cy.get('.cart_item');
  }

  getItemCount() {
    return cy.get('.cart_item').its('length');
  }

  getTotalPrice() {
    return cy.get('.summary_total_label');
  }

  finishCheckout() {
    cy.get('#finish').click();
  }

  getSubtotal() {
    return cy.get('.summary_subtotal_label');
  }
}

export class CheckoutCompletePage {

  getCompleteMessage() {
    return cy.get('.complete-text');
  }

  getCompleteHeader() {
      return cy.get('.complete-header');
  }

  backHome() {
    cy.get('#back-to-products').click();
  }

  getPonyExpress() {
    return cy.get('img[alt="Pony Express"]');
  }
}