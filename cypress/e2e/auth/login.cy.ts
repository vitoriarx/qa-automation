/// <reference types="cypress" /> 

interface LoginResonse {
    authorization: string
}
import loginPage from '../../pages/loginPage';

describe('Login testes', () => {
    it('Deve logar com sucesso', () => {
        cy.intercept('POST', 'login').as('loginRequest')

        loginPage.visit()
        loginPage.fillEmail('teste@qa.com')
        loginPage.fillPassword('123456')
        loginPage.submit()

        cy.wait('@loginRequest').then((interception) => {
            const response = interception.response?.body as LoginResponse

            expect(interception.response?.statusCode).to.eq(200)
            expect(response.authorization).to.exist
        })

        cy.url().should('include', '/home')
    })
})