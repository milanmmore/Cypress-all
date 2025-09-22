import ConfirmationPage from "./confirmationPage"

class CartPage {

    sumValidation(){
        let sum = 0
        cy.get('tbody tr td:nth-child(4) strong').each((el) => {
            sum = sum + (Number(el.text().split(' ')[1].trim()))
        }).then(() => {
            expect(sum).to.be.lessThan(200000)
        })
    }

    checkOutClick(){
        cy.contains('button', 'Checkout').click()
        return new ConfirmationPage()
    }

  

}

export default CartPage