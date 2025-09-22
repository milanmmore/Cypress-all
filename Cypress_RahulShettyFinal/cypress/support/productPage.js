import CartPage from "./cartPage"

class ProductPage {
    pageValidation() {
        cy.get('.col-lg-3 h1').should('have.text', 'Shop Name').should('be.visible')
        cy.get('.card').should('have.length', 4)
    }

    addSpecificProduct(productName) {
        cy.get('app-card').filter(`:contains(${productName})`).then((el) => {
            cy.wrap(el).contains('button', 'Add').click()
        })
    }

    addFirstProduct() {
        cy.get('.card').first().find('.btn').click()
    }

    checklist(){
        cy.get('.ml-auto li a').click()
        return new CartPage()
    }

}

export default ProductPage