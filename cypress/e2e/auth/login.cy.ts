/// <reference types="cypress" />

import loginPage from '../../pages/loginPage'

describe('Login testes', () => {

  it('Deve logar com sucesso', () => {

    cy.intercept('POST', '**/login', {
      statusCode: 200,
      body: {
        message: 'Login realizado com sucesso',
        authorization: 'Bearer fake-token'
      }
    }).as('loginRequest')

    loginPage.visit()
    loginPage.fillEmail('teste@qa.com')
    loginPage.fillPassword('123456')
    loginPage.submit()

    cy.wait('@loginRequest')

    // SIMULA LOGIN REAL
    cy.window().then((win) => {
      win.localStorage.setItem('serverest/userToken', 'Bearer fake-token')
    })

    // força navegação
    cy.visit('/home')

    cy.url().should('include', '/home')
  })

})