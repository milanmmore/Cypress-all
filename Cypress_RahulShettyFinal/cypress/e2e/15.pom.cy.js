///<reference types="cypress"/>

import HomePage from "../support/homePage"

describe('Verify the E2E flow  by using cypress', () => {
    before(function () {
        cy.fixture('e2eData').then(function (data) {
            //cy.log(data)
            this.data = data
        })
    })
    it('Verify submit test by using cypress', function () {

        const homePage = new HomePage()
        let productName = this.data.productName
        homePage.goto('https://rahulshettyacademy.com/loginpagePractise/')
        const productPage = homePage.login(this.data.userName, this.data.passWord)

        Cypress.config('defaultCommandTimeout', 6000)
        productPage.pageValidation()
        productPage.addSpecificProduct(productName)
        productPage.addFirstProduct()
        const cartPage = productPage.checklist()

        cartPage.sumValidation()
        const confirmationPage = cartPage.checkOutClick()
        confirmationPage.dropdownSelect()
        confirmationPage.checkBoxSelectandPurchase()
        confirmationPage.validateSucess().should('have.contain', 'Success')


    })
})