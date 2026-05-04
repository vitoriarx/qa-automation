Cypress.Commands.add('login', () => {
  const user = {
    nome: 'Usuário Teste',
    email: `teste${Date.now()}@qa.com`,
    password: '123456',
    administrador: 'true'
  }

  // cria usuário
  cy.request('POST', 'https://serverest.dev/usuarios', user)

  // login com usuário criado
  cy.request('POST', 'https://serverest.dev/login', {
    email: user.email,
    password: user.password
  }).then((response) => {
    window.localStorage.setItem('serverest/userToken', response.body.authorization)
  })
})