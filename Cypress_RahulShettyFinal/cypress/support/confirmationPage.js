class ConfirmationPage {
    dropdownSelect() {
        cy.get('.validate').type('India')
        cy.wait(2000)
        cy.get('.suggestions ul li a').click()
    }

    checkBoxSelectandPurchase() {
        cy.get('#checkbox2').click({force: true}) 
        cy.get('[value="Purchase"]').click()
    }

    validateSucess() {
        return cy.get('.alert')
    }

}

export default ConfirmationPage