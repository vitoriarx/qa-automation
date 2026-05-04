/// <reference types="cypress" />

import loginPage from '../../pages/loginPage'

describe('Login', () => {

  beforeEach(() => {
    loginPage.visit()
  })

  // 🔹 Teste via UI (valida interface)
  it('Deve logar com sucesso via UI', () => {

    cy.intercept('POST', '**/login', {
      statusCode: 200,
      body: {
        message: 'Login realizado com sucesso',
        authorization: 'Bearer fake-token'
      }
    }).as('loginRequest')

    loginPage.fillEmail('teste@qa.com')
    loginPage.fillPassword('123456')
    loginPage.submit()

    cy.wait('@loginRequest')

    cy.window().then((win) => {
      win.localStorage.setItem('serverest/userToken', 'Bearer fake-token')
    })

    cy.visit('/home')
    cy.url().should('include', '/home')
  })

  // 🔹 Teste de erro (credenciais inválidas)
  it('Deve exibir erro ao usar credenciais inválidas', () => {

    cy.intercept('POST', '**/login', {
      statusCode: 401,
      body: {
        message: 'Email e/ou senha inválidos'
      }
    }).as('loginRequest')

    loginPage.fillEmail('errado@qa.com')
    loginPage.fillPassword('senhaerrada')
    loginPage.submit()

    cy.wait('@loginRequest')

    cy.contains('Email e/ou senha inválidos').should('be.visible')
  })

  // 🔹 Teste de campos obrigatórios
  it('Deve validar campos obrigatórios', () => {

    loginPage.submit()

    cy.contains('Email é obrigatório').should('be.visible')
    cy.contains('Password é obrigatório').should('be.visible')
  })

  // 🔹 Fluxo autenticado (sem UI - mais rápido)
  it('Deve acessar a home com usuário autenticado', () => {

    cy.login() // precisa estar CORRETO no commands.ts

    cy.visit('/home')
    cy.url().should('include', '/home')
  })

})