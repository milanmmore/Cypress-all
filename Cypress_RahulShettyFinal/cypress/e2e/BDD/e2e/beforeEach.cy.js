beforeEach(function(){
    cy.fixture('e2eData').then(function (data) {
        //cy.log(data)
        this.data = data
    })
})