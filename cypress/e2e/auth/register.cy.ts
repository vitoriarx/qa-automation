// <reference types ="cypress" /> 

import registerPage from '../../pages/registerPage';
import {faker} from '@faker-js/faker';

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

    it("Deve validar campos obrigatórios", () => { 
        registerPage.visit()
        registerPage.submit()

        cy.contains('Nome é obrigatório').should('be.visible')
        cy.contains('Email é obrigatório').should('be.visible')
        cy.contains('Password é obrigatório').should('be.visible')

    })

    it("Deve exibir erro para email duplicado", () => {
        const user = {
            name: 'Teste de qualidade',
            email: `user_${Date.now()}@test.com`,
            password: '123456'
        }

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


        registerPage.visit()
        registerPage.fillName('Teste de qualidade')
        registerPage.fillEmail('admin@admin.com')
        registerPage.fillPassword('123456')
        registerPage.submit()

        cy.contains('Este email já está sendo usado').should('be.visible')
    })
})