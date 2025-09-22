import ProductPage from "./productPage"

class HomePage{

    goto(url){
        cy.visit(url)
    }

    login(userName,passWord){
        cy.get('#username').type(userName)
        cy.get('#password').type(passWord)
        cy.get('#terms').check()
        cy.get('#signInBtn').click()
        cy.wait(2000)
        return new ProductPage()
    }
}

export default HomePage