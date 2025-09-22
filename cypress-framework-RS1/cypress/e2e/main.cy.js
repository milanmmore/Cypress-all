// <reference types="cypress" />
describe('RahulShettyAcademy Test Suit', () => {
  it('Testcase1 : Validate Rahulshetty Academy page and navigate to Cypress course', () => {
      cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
      cy.get('.search-keyword').type('ca');
      cy.get('.products').as('productLocator');
      cy.get('@productLocator').find('.product').should('have.length', 4);
      cy.get('@productLocator').find('.product').eq(2).contains('ADD TO CART').click();
      cy.get('.cart-icon > img').click();
  })

  it('Testcase2 : Validate the total price of items in the cart', () => {
      cy.get('.promoCode').type('rahulshettyacademy');
      cy.get('.promoBtn').click();
      cy.get('.promoInfo').should('have.text', 'Code applied ..!');
      cy.get('.discountAmt').then((element) => {
          const discountAmount = parseFloat(element.text());
          cy.get('.totalAmount').then((totalElement) => {
              const totalAmount = parseFloat(totalElement.text());
              expect(totalAmount).to.equal(discountAmount);
          });
      });
  })
  
})