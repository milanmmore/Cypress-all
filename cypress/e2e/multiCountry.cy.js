describe('Multi Country Application Test', () => {
    const country_code = ['/in/','/ca/','/us/','/uk/','/au/'];
    it('Testcase1', () => {
        //add code hear
        country_code.forEach((country) => {
            cy.visit(`https://apple.com/${country}/`);
            cy.url().should('include', country);
            cy.VerifyCountry(country).then((countryName) => {
                cy.get('[title="Choose your country or region"]').should('have.text', countryName);
            });
        });
    });
});
