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

  // HOOKS
  before(() => {
    cy.log('  Tests Start');
  });

  beforeEach(() => {
    inventory.visit();
  });

  afterEach(() => {
    cy.log('Test Done');
  });

  after(() => {
    cy.log(' Tests End');
  });


  // INVENTORY PAGE 

  describe('Inventory Page', () => {
    it(' 1: Verificar que la página de inventario carga correctamente', () => {
      cy.url().should('include', 'inventory');
      cy.get('#inventory_container').should('be.visible');
    });

    it(' 2: Verificar que hay productos disponibles', () => {
      cy.get('.inventory_item').should('have.length.greaterThan', 0);
      cy.get('.inventory_item_name').first().should('be.visible');
    });

    it(' 3: Agregar un producto al carrito', () => {
      cy.get('.btn_inventory').first().click();
      cy.get('.shopping_cart_badge').should('contain', '1');
    });

    it(' 4: Verificar que el filtro de ordenamiento existe', () => {
      cy.get('.product_sort_container').should('be.visible');
    });

    it(' 5: Verificar precio de productos', () => {
      cy.get('.inventory_item_price').first().should('be.visible');
      cy.get('.inventory_item_price').first().should('contain', '$');
    });
  });


  // CART PAGE 

  describe('Cart Page', () => {
    beforeEach(() => {
      cy.get('.btn_inventory').first().click();
      cy.get('.shopping_cart_link').click();
    });

    it(' 1: Verificar que la página del carrito carga', () => {
      cy.url().should('include', 'cart');
      cy.get('#cart_contents_container').should('be.visible');
    });

    it(' 2: Verificar que el producto está en el carrito', () => {
      cy.get('.cart_item').should('have.length.greaterThan', 0);
    });

    it(' 3: Verificar botón de Checkout', () => {
      cy.get('.checkout_button').should('be.visible');
      cy.get('.checkout_button').should('contain', 'Checkout');
    });

    it(' 4: Verificar opción de continuar comprando', () => {
      cy.get('.btn_secondary').contains('Continue Shopping').should('be.visible');
    });

    it(' 5: Remover producto del carrito', () => {
      cy.get('.cart_item').should('exist');
      cy.get('button[id^="remove-"]').first().click();
      cy.get('.cart_item').should('not.exist');
    });
  });


  // CHECKOUT INFORMATION PAGE 

  describe('Checkout Information Page', () => {
    beforeEach(() => {
      cy.get('.btn_inventory').first().click();
      cy.get('.shopping_cart_link').click();
      cy.get('.checkout_button').click();
    });

    it(' 1: Verificar que la página de información de comprador carga', () => {
      cy.url().should('include', 'checkout-step-one');
      cy.get('#checkout_info_container').should('be.visible');
    });

    it(' 2: Verificar campos de información presentes', () => {
      cy.get('#first-name').should('be.visible');
      cy.get('#last-name').should('be.visible');
      cy.get('#postal-code').should('be.visible');
    });

    it(' 3: Llenar información del comprador correctamente', () => {
      cy.get('#first-name').type('Juan');
      cy.get('#last-name').type('Pérez');
      cy.get('#postal-code').type('28001');
      cy.get('.btn_primary').should('be.enabled');
    });

    it(' 4: Verificar botón Continue', () => {
      cy.get('.btn_primary').should('be.visible');
      cy.get('.btn_primary').should('contain', 'Continue');
    });

    it(' 5: Verificar que falta nombre genera error', () => {
      cy.get('#last-name').type('Pérez');
      cy.get('#postal-code').type('28001');
      cy.get('.btn_primary').click();

      cy.get('.error-message-container').should('be.visible');
    });
  });


  // CHECKOUT OVERVIEW PAGE 

  describe('Checkout Overview Page', () => {
    beforeEach(() => {
      cy.get('.btn_inventory').first().click();
      cy.get('.shopping_cart_link').click();
      cy.get('.checkout_button').click();
      cy.get('#first-name').type('Juan');
      cy.get('#last-name').type('Pérez');
      cy.get('#postal-code').type('28001');
      cy.get('.btn_primary').click();
    });

    it(' 1: Verificar que carga página de resumen', () => {
      cy.url().should('include', 'checkout-step-two');
      cy.get('#checkout_summary_container').should('be.visible');
    });

    it(' 2: Verificar que los productos están en el resumen', () => {
      cy.get('.cart_item').should('have.length.greaterThan', 0);
    });

    it(' 3: Verificar que hay información de envío', () => {
      cy.get('.summary_info').should('be.visible');
    });

    it(' 4: Verificar botón Finish', () => {
      cy.get('.btn_action').should('be.visible');
      cy.get('.btn_action').should('contain', 'Finish');
    });

    it(' 5: Verificar precio total mostrado', () => {
      cy.get('.summary_total_label').should('be.visible');
      cy.get('.summary_total_label').should('contain', '$');
    });
  });


  // CHECKOUT COMPLETE PAGE 

  describe('Checkout Complete Page', () => {
    beforeEach(() => {
      cy.get('.btn_inventory').first().click();
      cy.get('.shopping_cart_link').click();
      cy.get('.checkout_button').click();
      cy.get('#first-name').type('Juan');
      cy.get('#last-name').type('Pérez');
      cy.get('#postal-code').type('28001');
      cy.get('.btn_primary').click(); 
      cy.get('.btn_action').click();  
    });

    it(' 1: Verificar que la página de finalización carga', () => {
      cy.url().should('include', 'checkout-complete');
      cy.get('#checkout_complete_container').should('be.visible');
    });

    it(' 2: Verificar mensaje de éxito', () => {
      cy.get('.complete-header').should('be.visible');
      cy.get('.complete-header').should('contain', 'Thank you');
    });

    it(' 3: Verificar icono de confirmación', () => {
      cy.get('.pony_express').should('be.visible');
    });

    it(' 4: Verificar botón Back Home', () => {
      cy.get('.btn_primary').should('be.visible');
      cy.get('.btn_primary').should('contain', 'Back Home');
    });

    it(' 5: Verificar descripción de mensaje completo', () => {
      cy.get('.complete-text').should('be.visible');
      cy.get('.complete-text').should('contain', 'order has been dispatched');
    });
  });
});
