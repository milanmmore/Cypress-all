import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor"

let id;
let token;


When('I send a GET request to reqres.in',()=>{
    cy.request({
        url: 'https://reqres.in/api/users/3',
        method:'GET',
        headers: {
          'x-api-key': 'reqres-free-v1'
        }
    })
      .then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('data');
      expect(response.body.data).to.have.property('id', 3);
      expect(response.body.data).to.have.property('email');
      cy.log('GET Request - Response data for user with id 3  is  ' + JSON.stringify(response.body));
      console.log('Response data is ' + JSON.stringify(response.body));
      })
    })

  When('I send a POST request to reqres.in for login', () => {
    const requestBody = {
      "email": "eve.holt@reqres.in",
      "password": "cityslicka"
    };
    cy.request({
    method: 'POST',
    url: 'https://reqres.in/api/register',
    headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'reqres-free-v1'
    },
    body: {
        email: "eve.holt@reqres.in", 
        password: "pistol"  // Required field for successful request
    }
}).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body).to.have.property('id');
    expect(response.body).to.have.property('token'); 
    id = response.body.id;
    token = response.body.token;
});
})

Then('the response status code should be 200', () => {
    cy.log("id generated " + id)
    cy.log("token generated is " + token)
}
)



    