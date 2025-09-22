import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor"
import HomePage from "../../../support/homePage"
const homePage = new HomePage()

Given('I am on ecommerce page', function () {
    this.productName = this.data.productName
    homePage.goto('https://rahulshettyacademy.com/loginpagePractise/')

})

When('I login to the application', function () {
    this.productPage = homePage.login(this.data.userName, this.data.passWord)
})

When('I add item in card and checkout', function () {
    this.productPage.pageValidation()
    this.productPage.addSpecificProduct(this.productName)
    this.productPage.addFirstProduct()
})

When('validate total price limit', function () {
    this.cartPage = this.productPage.checklist()

    this.cartPage.sumValidation()
})

Then('Select the country and Sumbit', function () {
    const confirmationPage = this.cartPage.checkOutClick()
    confirmationPage.dropdownSelect()
    confirmationPage.checkBoxSelectandPurchase()
    confirmationPage.validateSucess().should('have.contain', 'Success')
})

When('login the application',function(dataTable){
    //cy.log(dataTable.rawTable, dataTable.rawTable[1][1])
   this.productPage = homePage.login(dataTable.rawTable[1][0], dataTable.rawTable[1][1])
})