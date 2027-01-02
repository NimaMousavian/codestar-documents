import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { Login } from './login';
import { AuthService } from '../../services/auth';

@Component({
  standalone: true,
  template: `<p>صفحه اصلی</p>`,
})
class DummyHomeComponent {}

describe('Login Failure Integration', () => {
  let fixture: ComponentFixture<Login>;
  let component: Login;
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        AuthService,
        provideRouter([
          { path: '', component: DummyHomeComponent },
          { path: 'login', component: Login },
        ]),
      ],
    }).compileComponents();

    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);

    // پیش‌نیاز: ثبت یک کاربر معتبر در سیستم
    authService.register('reza_ahmadi', 'correct_pass_123');
    authService.logout();

    await router.navigate(['/login']);

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should reject invalid password, stay on /login, and show error alert', async () => {
    component.loginForm.setValue({
      username: 'reza_ahmadi',
      password: 'wrong_password',
    });

    component.onSubmit();
    fixture.detectChanges();
    await fixture.whenStable();

    const alertEl: HTMLElement | null = fixture.nativeElement.querySelector('.alert-error');

    expect(authService.isAuthenticated()).toBe(false);
    expect(authService.currentUser()).toBeNull();
    expect(router.url).toBe('/login');
    expect(alertEl).not.toBeNull();
    expect(alertEl?.textContent).toContain('نام کاربری یا رمز عبور اشتباه است.');
  });
});
