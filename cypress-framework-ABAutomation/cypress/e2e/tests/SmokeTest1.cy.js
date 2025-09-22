import { homePage } from '../../pages/homePage';
const homePageObj = new homePage();
//import { LoginPage } from '../../pageObjects/LoginPage';
//import { CartPage } from '../../pageObjects/CartPage';
import testData  from '../../fixtures/testData.json';
describe('Automation Framework Sanity Testsuite', {retries:1},  () => {
    before(() => {
        cy.login(testData.login.email, testData.login.password);
    })
    it('Add to cart flow - 4', { tags: ['Extra', 'Add'] }, () => {
        cy.log(testData.product.productName);
        homePageObj.searchProduct(testData.product.productName);
        homePageObj.addToCart();
        homePageObj.verifySucessMessage()
            .invoke('text')
            .then((text) => {
                expect(text).to.include(testData.message.successMessage);
        });
    });
    it('Add to cart flow - 5', { tags: ['regression'] }, () => {
        cy.log(testData.product.productName);
        homePageObj.searchProduct(testData.product.productName);
        homePageObj.addToCart();
        homePageObj.verifySucessMessage()
            .invoke('text')
            .then((text) => {
                expect(text).to.include(testData.message.successMessage);
        });
    });

    it('Add to cart flow - 6', { tags: ['smoke', 'regression'] }, () => {
        cy.log(testData.product.productName);
        homePageObj.searchProduct(testData.product.productName);
        homePageObj.addToCart();
        homePageObj.verifySucessMessage()
            .invoke('text')
            .then((text) => {
                expect(text).to.include(testData.message.successMessage);
        });
    });

});
