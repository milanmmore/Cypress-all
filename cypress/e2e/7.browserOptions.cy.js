describe('Launch browser in incognito mode', () => {
    it('TEstcase1', () => {
        //add code hear
        cy.visit('https://google.com', {
            onBeforeLoad: (win) => {
                win.localStorage.clear();
                win.sessionStorage.clear();
            }
        });

    });
});
