describe('Dublicate User Registration Flow with Cypress', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('register', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'practice_users_v1',
          JSON.stringify([{ username: 'existing_user', password: 'password123' }]),
        );
      },
    });
  });

  it('prevents registering a duplicate username, stays on /register, and shows an error message', () => {
    cy.get('input[formControlName="username"]').type('existing_user');
    cy.get('input[formControlName="password"]').type('newpass456');

    cy.get('button[type="submit"]').click();

    cy.location('pathname').should('eq', '/register');
    cy.location('pathname').should('not.include', '/profile');

    cy.get('.alert-error').should('be.visible').and('contain.text', 'قبلاً ثبت شده');

    cy.window().then((win) => {
      const storedUsers = JSON.parse(win.localStorage.getItem('practice_users_v1') || '[]');
      const currentUser = win.localStorage.getItem('practice_current_user_v1');

      expect(storedUsers).to.have.length(1);
      expect(currentUser).to.be.null;
    });
  });
});
