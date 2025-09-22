///<reference types="cypress"/>

describe('Verify script 2', function () {
    it('verify script 2 in cypress', function () {
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/')
        cy.get('input[type="search"]').type('ca')
        cy.wait(2000)
        cy.get('.products').find('.product').should('have.length', 4)
        cy.get('.products').find('.product').eq(1).contains('ADD TO CART').click()
    })

    it('click on product by iterating element', function () {
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/')
        cy.get('input[type="search"]').type('ca')
        cy.get('.products').find('.product').each(($el, index, arr) => {
            const productText = $el.find('.product-name').text()
            if (productText.includes('Cashews')) {
                cy.wrap($el).find('button').click()
            }
        })
    })

    it('retriving of text', () => {
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/')
        cy.get('[class="brand greenLogo"]').then(function (el) {
            const txt = el.text()
            cy.log(txt)
        })

    })

    it('alising in cypress', () => {
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/')
        cy.get('input[type="search"]').type('ca')
        cy.wait(2000)
        cy.get('.products').as('productName')
        cy.get('@productName').find('.product').should('have.length', 4)
        cy.get('@productName').find('.product').eq(1).contains('ADD TO CART').click()
        cy.get('@productName').find('.product').each(($el, index, arr) => {
            const productText = $el.find('.product-name').text()
            if (productText.includes('Cashews')) {
                cy.wrap($el).find('button').click()
            }
        })
    })

    it.only('Verify complete E2E flow by using cypress', function () {
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/')
        cy.get('input[type="search"]').type('ca')
        cy.get('.products').find('.product').as('allProduct')
        cy.get('@allProduct').each(function ($el, index, arr) {
            const txt = $el.find('.product-name').text()
            if (txt.includes('Cashews')) {
                cy.wrap($el).contains('ADD TO CART').click()
            }
        })
        cy.get('.cart-icon').click()
        cy.contains('PROCEED TO CHECKOUT').click()
        cy.contains('Place Order').click()
    })

})