
import {
  InventoryPage,
  CartPage,
  CheckoutInformationPage,
  CheckoutOverviewPage,
  CheckoutCompletePage
} from '../pageObjects/pageObjects';

describe(' TEST - SauceDemo', () => {
  const inventory = new InventoryPage();
  const cart = new CartPage();
  const checkoutInfo = new CheckoutInformationPage();
  const checkoutOverview = new CheckoutOverviewPage();
  const checkoutComplete = new CheckoutCompletePage();
  before(() => {
    cy.log('Iniciando  Tests');
  });

  beforeEach(() => {
    inventory.visit();
  });

  afterEach(() => {
    cy.log(' test completado');
  });

  after(() => {
    cy.log(' Tests finalizados');
  });


  // INVENTORY PAGE - 5 TESTS

  describe('Inventory Page - ', () => {
    it(' 1: Ver que hay productos visibles', () => {
      inventory.getProductCount().should('be.greaterThan', 0);

      cy.get('.inventory_item').first().within(() => {
        cy.get('.inventory_item_name').should('be.visible');
        cy.get('.inventory_item_price').should('be.visible');
      });
    });

    it(' 2: Verificar funcionamiento del ordenamiento por precio', () => {
      cy.get('[data-test="product-sort-container"]').select('lohi');

      cy.get('.inventory_item_price').then((prices) => {
        const actualPrices = [...prices].map(el =>
          parseFloat(el.textContent.replace('$', ''))
        );
        const expectedPrices = [...actualPrices].sort((a, b) => a - b);

        expect(actualPrices).to.deep.equal(expectedPrices);
      });
    });

    it(' 3: Agregar más productos al carrito', () => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
      cy.get('[data-test="shopping-cart-badge"]').should('contain', '2');
    });

    it(' 4: Eliminar producto desde el inventario', () => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      cy.get('[data-test="shopping-cart-badge"]').should('contain', '1');
      cy.get('[data-test="remove-sauce-labs-backpack"]').click();
      cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
    });

    it(' 5: Verificar que un item específico sea visible', () => {
      inventory.isItemVisible('Sauce Labs Backpack');
      inventory.isItemVisible('Sauce Labs Bike Light');
    });
  });


  // CART PAGE - 5 TESTS

  describe('Cart Page - ', () => {
    beforeEach(() => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
      inventory.goToCart();
    });

    it(' 1: Confirmar cantidad de items en carrito', () => {
      cart.getCartItems().should('eq', 2);
    });

    it(' 2: Confirmar información basica de productos en carrito', () => {
      cy.get('.cart_item').should('have.length', 2);
      cy.get('.cart_item').first().within(() => {
        cy.get('.inventory_item_name').should('be.visible');
        cy.get('.inventory_item_price').should('be.visible');
      });
    });

    it(' 3: Remover un item específico usando POM', () => {
      cart.getCartItems().should('eq', 2);
      cart.removeItem('Sauce Labs Backpack');
      cart.getCartItems().should('eq', 1);
    });

    it(' 4: Verificar que continuar comprando regresa al inventario', () => {
      cart.getContinueShopping(); 
      cy.url().should('include', 'inventory');
      cy.get('.inventory_item').should('have.length.greaterThan', 0);
    });

    it(' 5: Verificar que el badge del carrito coincide con los items', () => {
      cart.getCartBadge().should('have.text', '2');
    });
  });


  // CHECKOUT INFORMATION PAGE - 5 TESTS (CORREGIDO)

  describe('Checkout Information Page - ', () => {
    beforeEach(() => {
      inventory.visit(); // login + inventory
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      inventory.goToCart();
      cart.checkoutItems();

  
      cy.url().should('include', 'checkout-step-one');
    });

    it(' 1: Muestra error si no se llena ningún campo', () => {
      checkoutInfo.getContinueButton().click();

      checkoutInfo.getErrorMessage()
        .should('be.visible')
        .and('contain.text', 'Error')
        .and('contain.text', 'First Name');
    });

    it(' 2: Error cuando falta solo el apellido', () => {
      // Solo nombre y CP
      cy.get('[data-test="firstName"]').type('Mau');
      cy.get('[data-test="postalCode"]').type('97345');
      checkoutInfo.continueCheckout();

      checkoutInfo.getErrorMessage()
        .should('be.visible')
        .and('contain.text', 'Last Name');
    });

    it(' 3: Error cuando falta solo el código postal', () => {
      // Solo nombre y apellido
      cy.get('[data-test="firstName"]').type('Miaureen');
      cy.get('[data-test="lastName"]').type('Miau');
      checkoutInfo.continueCheckout();

      checkoutInfo.getErrorMessage()
        .should('be.visible')
        .and('contain.text', 'Postal Code');
    });

    it(' 4: Llenar formulario correctamente y pasar al siguiente paso', () => {
      checkoutInfo.fillUserInfo('Maureen', 'Tellez', '97345');
      checkoutInfo.continueCheckout();

      cy.url().should('include', 'checkout-step-two');
    });

    it(' 5: Botón cancel regresa al carrito con el item', () => {
      cy.get('[data-test="cancel"]').click();

      cy.url().should('include', 'cart');
      cy.get('.cart_item').should('have.length.at.least', 1);
    });
  });


  // CHECKOUT OVERVIEW PAGE - 5 TESTS
  describe('Checkout Overview Page - ', () => {
    beforeEach(() => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
      inventory.goToCart();
      cart.checkoutItems();
      checkoutInfo.fillUserInfo('Maureen', 'Miau', '28001');
      checkoutInfo.continueCheckout();
    });

    it(' 1: Verificar cantidad de items en resumen (POM)', () => {
      checkoutOverview.getItemCount().should('eq', 2);
    });

    it(' 2: Verificar subtotal visible y con texto esperado', () => {
      checkoutOverview.getSubtotal()
        .should('be.visible')
        .and('contain.text', 'Item total');
    });

    it(' 3: Verificar total visible y con formato de precio', () => {
      checkoutOverview.getTotalPrice()
        .should('be.visible')
        .invoke('text')
        .then((text) => {
          expect(text).to.match(/Total:\s*\$\d+\.\d{2}/);
        });
    });

    it(' 4: Verificar que el resumen muestra los artículos correctos', () => {
      checkoutOverview.getItemList()
        .should('have.length', 2)
        .first()
        .within(() => {
          cy.get('.inventory_item_name').should('be.visible');
          cy.get('.inventory_item_price').should('be.visible');
        });
    });

    it(' 5: Verificar que se puede finalizar la compra desde overview', () => {
      checkoutOverview.finishCheckout();
      cy.url().should('include', 'checkout-complete');
    });
  });


  // CHECKOUT COMPLETE PAGE  
  describe('Checkout Complete Page - ', () => {
    beforeEach(() => {
      // Flujo completo hasta checkout complete
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      inventory.goToCart();
      cart.checkoutItems();
      checkoutInfo.fillUserInfo('Maureen', 'Tellez', '97345');
      checkoutInfo.continueCheckout();
      checkoutOverview.finishCheckout();
    });

    it(' 1: Confirmar mensaje de exito con POM', () => {
      checkoutComplete.getCompleteHeader()
        .should('be.visible')
        .and('contain.text', 'Thank you');
    });

    it(' 2: Confirmar texto  del pedido', () => {
      checkoutComplete.getCompleteMessage()
        .should('be.visible')
        .and('contain.text', 'dispatched');
    });

    it(' 3: Confirmar imagen de confirmación Pony Express', () => {
  checkoutComplete.getPonyExpress()
    .should('be.visible')
    .and(($img) => {
      const src = $img.attr('src');
    
      expect(src, 'src es una imagen PNG en base64').to.match(/^data:image\/png;base64,/);
    });
});


    it(' 4: Verificar funcionamiento del botón Back Home (POM)', () => {
      checkoutComplete.backHome();
      cy.url().should('include', 'inventory');
      cy.get('.inventory_item').should('have.length.greaterThan', 0);
    });

    it(' 5: Confirmar que el carrito queda vacío después de la compra', () => {
      cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
    });
  });
});
