class LoginPage {
  visit() {
    cy.visit('/login')
  }

  fillEmail(email: string) {
    cy.get('[data-testid="email"]').type(email)
  }

  fillPassword(password: string) {
    cy.get('[data-testid="senha"]').type(password)
  }

  submit() {
    cy.get('[data-testid="entrar"]').click()
  }
}

export default new LoginPage()