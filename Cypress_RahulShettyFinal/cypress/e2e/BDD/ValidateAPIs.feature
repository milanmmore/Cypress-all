Feature: Validate ALL API Methods (GET POST PUT DELETE PATCH)

  Scenario: TC_001 reqres.in/api/login
    When I send a GET request to reqres.in

  Scenario: Validate POST request
    When I send a POST request to reqres.in for login
    Then the response status code should be 200
