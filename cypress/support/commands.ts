/// <reference types="cypress" />

Cypress.Commands.add('login', () => {
  window.localStorage.setItem('serverest/userToken', 'Bearer fake-token')
})

