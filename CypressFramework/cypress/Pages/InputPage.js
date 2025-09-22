class InputPage {
    visit() {
        cy.visit('https://practice.expandtesting.com/input');
    }
    getTitle() {
        return cy.contains('Input');
    }
    
}
    export default InputPage;