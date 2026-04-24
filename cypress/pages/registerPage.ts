class RegisterPage {
  visit() {
    cy.visit('/cadastrarusuarios')
  }

  fillName(name: string) {
    cy.get('[data-testid="nome"]').type(name)
  }

  fillEmail(email: string) {
    cy.get('[data-testid="email"]').type(email)
  }

  fillPassword(password: string) {
    cy.get('[data-testid="password"]').type(password)
  }

  submit() {
    cy.get('[data-testid="cadastrar"]').click()
  }
}

export default new RegisterPage()