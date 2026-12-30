/// <reference types="cypress" />

describe('Registration Flow with Cypress', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('/register');
  });

  it('registers a new user with username and redirects to home page', () => {
    cy.get('input[formControlName="username"]').type('cypress_user_01');
    cy.get('input[formControlName="password"]').type('Pass1234');

    cy.get('button[type="submit"]').click();

    cy.location('pathname').should('eq', '/');

    cy.window().then((win) => {
      const storedUsers = win.localStorage.getItem('practice_users_v1');
      const currentUser = win.localStorage.getItem('practice_current_user_v1');

      expect(storedUsers).to.include('cypress_user_01');
      expect(currentUser).to.equal('cypress_user_01');
    });
  });
});
