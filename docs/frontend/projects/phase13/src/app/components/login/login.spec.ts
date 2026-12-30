import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest'; //
import { Login } from './login';
import { AuthService } from '../../services/auth';

describe('LoginComponent', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let authServiceMock: { login: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    authServiceMock = {
      login: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [{ provide: AuthService, useValue: authServiceMock }, provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should mark form as invalid when fields are empty or too short', () => {
    expect(component.loginForm.invalid).toBe(true);

    component.loginForm.setValue({ username: 'ab', password: '123' });
    expect(component.loginForm.controls.username.invalid).toBe(true);
    expect(component.loginForm.controls.password.invalid).toBe(true);
  });

  it('should not call AuthService.login when form is invalid', () => {
    component.onSubmit();

    expect(authServiceMock.login).not.toHaveBeenCalled();
    expect(component.loginForm.controls.username.touched).toBe(true);
    expect(component.loginForm.controls.password.touched).toBe(true);
  });

  it('should call AuthService.login and clear errorMessage on success', () => {
    authServiceMock.login.mockReturnValue({ ok: true });
    component.errorMessage.set('خطای قبلی');

    component.loginForm.setValue({ username: 'ali_rezaei', password: 'password123' });
    component.onSubmit();

    expect(authServiceMock.login).toHaveBeenCalledWith('ali_rezaei', 'password123');
    expect(component.errorMessage()).toBeNull();
  });

  it('should display errorMessage when login fails', () => {
    authServiceMock.login.mockReturnValue({
      ok: false,
      message: 'نام کاربری یا رمز عبور اشتباه است.',
    });

    component.loginForm.setValue({ username: 'ali_rezaei', password: 'wrong' });
    component.onSubmit();
    fixture.detectChanges();

    const alertEl: HTMLElement | null = fixture.nativeElement.querySelector('.alert-error');
    expect(component.errorMessage()).toBe('نام کاربری یا رمز عبور اشتباه است.');
    expect(alertEl?.textContent).toContain('نام کاربری یا رمز عبور اشتباه است.');
  });
});
