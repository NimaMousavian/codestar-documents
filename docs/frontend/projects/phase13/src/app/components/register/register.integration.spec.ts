import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { AuthService } from '../../services/auth';
import { Login } from '../login/login';
import { Profile } from '../profile/profile';
import { authGuard } from '../../guards/auth-guard';

@Component({
  standalone: true,
  template: `<p>صفحه اصلی</p>`,
})
class DummyHomeComponent {}

describe('AuthGuard + LoginComponent + AuthService + Profile Integration', () => {
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Login, Profile],
      providers: [
        AuthService,
        provideRouter([
          { path: '', component: DummyHomeComponent },
          { path: 'login', component: Login },
          {
            path: 'profile',
            component: Profile,
            canActivate: [authGuard],
          },
        ]),
      ],
    }).compileComponents();

    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should redirect unauthenticated user from /profile to /login, then allow /profile after login', async () => {
    // ۱. تلاش برای ورود به مسیر خصوصی بدون لاگین
    await router.navigate(['/profile']);
    expect(router.url).toBe('/login');

    // ۲. ثبت یک کاربر معتبر و ورود از طریق LoginComponent
    authService.register('sara_k', '123456');
    authService.logout();
    await router.navigate(['/login']);

    const loginFixture: ComponentFixture<Login> = TestBed.createComponent(Login);
    loginFixture.detectChanges();

    loginFixture.componentInstance.loginForm.setValue({
      username: 'sara_k',
      password: '123456',
    });
    loginFixture.componentInstance.onSubmit();
    await loginFixture.whenStable();

    expect(router.url).toBe('/');
    expect(authService.isAuthenticated()).toBe(true);

    // ۳. اکنون دسترسی به /profile مجاز است
    const navigatedToProfile = await router.navigate(['/profile']);
    expect(navigatedToProfile).toBe(true);
    expect(router.url).toBe('/profile');
  });
});
