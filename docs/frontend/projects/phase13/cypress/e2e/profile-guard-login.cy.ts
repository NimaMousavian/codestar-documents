/// <reference types="cypress" />

describe('Profile Guard and Login Flow with Cypress', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('/login', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'practice_users_v1',
          JSON.stringify([{ username: 'member_user', password: 'SecretPassword1' }]),
        );
      },
    });
  });

  it('redirects unauthenticated user from /profile to /login, then allows access after login', () => {
    // ۱. تلاش برای ورود به مسیر خصوصی بدون لاگین
    cy.visit('/profile');
    cy.location('pathname').should('include', '/login');
    cy.location('pathname').should('not.include', '/profile');

    // ۲. ورود با نام کاربری و رمز عبور معتبر
    cy.get('input[formControlName="username"]').type('member_user');
    cy.get('input[formControlName="password"]').type('SecretPassword1');
    cy.get('button[type="submit"]').click();

    // ۳. انتقال به صفحه اصلی پس از ورود موفق
    cy.location('pathname').should('eq', '/');

    // ۴. دسترسی مجاز به صفحه خصوصی Profile
    cy.visit('/profile');
    cy.location('pathname').should('include', '/profile');
    cy.contains('پروفایل کاربری').should('be.visible');
    cy.contains('member_user').should('be.visible');
  });
});
