/// <reference types="cypress" />

import registerPage from '../../pages/registerPage'
import { faker } from '@faker-js/faker'

describe('Cadastro de usuário', () => {

  it('Deve cadastrar um usuário com sucesso', () => {

    const name = faker.person.fullName()
    const email = faker.internet.email()
    const password = '123456'
    
    registerPage.visit()
    registerPage.fillName(name)
    registerPage.fillEmail(email)
    registerPage.fillPassword(password)
    registerPage.submit()

    cy.contains('Cadastro realizado com sucesso').should('be.visible')
  })

  it('Deve validar campos obrigatórios', () => { 
    registerPage.visit()
    registerPage.submit()

    cy.contains('Nome é obrigatório').should('be.visible')
    cy.contains('Email é obrigatório').should('be.visible')
    cy.contains('Password é obrigatório').should('be.visible')
  })

  it('Deve exibir erro para email duplicado', () => {

    const user = {
      name: faker.person.fullName(),
      email: faker.internet.email(),
      password: '123456'
    }

    // 🔥 cria o usuário primeiro
    cy.request({
      method: 'POST',
      url: 'https://serverest.dev/usuarios',
      body: {
        nome: user.name,
        email: user.email,
        password: user.password,
        administrador: 'false'
      }
    })

    // 🔥 tenta cadastrar novamente com o MESMO email
    registerPage.visit()
    registerPage.fillName(user.name)
    registerPage.fillEmail(user.email)
    registerPage.fillPassword(user.password)
    registerPage.submit()

    cy.contains('Este email já está sendo usado').should('be.visible')
  })

})