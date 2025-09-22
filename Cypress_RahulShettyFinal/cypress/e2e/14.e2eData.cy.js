///<reference types="cypress"/>

describe('Verify the E2E flow  by using cypress', () => {
    before(function(){
        cy.fixture('e2eData').then(function (data) {
            //cy.log(data)
            this.data = data
        })
    })
    it('Verify submit test by using cypress', function() {
        let productName = this.data.productName
        cy.visit('https://rahulshettyacademy.com/loginpagePractise/')
        cy.get('#username').type(this.data.userName)
        cy.get('#password').type(this.data.passWord)
        cy.get('#terms').check()
        cy.get('#signInBtn').click()
        cy.wait(2000)
        Cypress.config('defaultCommandTimeout',6000)
        cy.get('.col-lg-3 h1').should('have.text', 'Shop Name').should('be.visible')
        cy.get('.card').should('have.length', 4)
        cy.get('app-card').filter(`:contains(${productName})`).then((el) => {
            cy.wrap(el).contains('button', 'Add').click()
        })
        cy.get('.card').first().find('.btn').click()
        cy.get('.ml-auto li a').click()
        let sum = 0
        cy.get('tbody tr td:nth-child(4) strong').each((el) => {
            sum = sum + (Number(el.text().split(' ')[1].trim()))
        }).then(() => {
            expect(sum).to.be.lessThan(200000)
        })
        cy.contains('button', 'Checkout').click()
        cy.get('.validate').type('India')
        cy.wait(2000)
        cy.get('.suggestions ul li a').click()
        cy.get('#checkbox2').click({force: true}) 
        cy.get('[value="Purchase"]').click()
        cy.get('.alert').should('have.contain', 'Success')
    })
})