import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { Register } from './register';
import { AuthService } from '../../services/auth';

describe('RegisterComponent', () => {
  let component: Register;
  let fixture: ComponentFixture<Register>;
  let authServiceMock: { register: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    authServiceMock = {
      register: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [Register],
      providers: [{ provide: AuthService, useValue: authServiceMock }, provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Register);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should disable submit button when form is invalid', () => {
    const submitBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.submit-btn');
    expect(submitBtn.disabled).toBe(true);

    component.registerForm.setValue({ username: 'ali_rezaei', password: 'secret' });
    fixture.detectChanges();

    expect(submitBtn.disabled).toBe(false);
  });

  it('should not call AuthService.register when form is invalid', () => {
    component.registerForm.setValue({ username: 'al', password: '12' });
    component.onSubmit();

    expect(authServiceMock.register).not.toHaveBeenCalled();
    expect(component.registerForm.controls.username.touched).toBe(true);
    expect(component.registerForm.controls.password.touched).toBe(true);
  });

  it('should call AuthService.register and clear errorMessage on success', () => {
    authServiceMock.register.mockReturnValue({ ok: true });
    component.errorMessage.set('خطای قبلی');

    component.registerForm.setValue({ username: 'new_user', password: 'password123' });
    component.onSubmit();

    expect(authServiceMock.register).toHaveBeenCalledWith('new_user', 'password123');
    expect(component.errorMessage()).toBeNull();
  });

  it('should show error alert when username already exists', () => {
    authServiceMock.register.mockReturnValue({
      ok: false,
      message: 'این نام کاربری قبلاً ثبت شده است.',
    });

    component.registerForm.setValue({ username: 'existing_user', password: 'password123' });
    component.onSubmit();
    fixture.detectChanges();

    const alertEl: HTMLElement | null = fixture.nativeElement.querySelector('.alert-error');
    expect(component.errorMessage()).toBe('این نام کاربری قبلاً ثبت شده است.');
    expect(alertEl?.textContent).toContain('این نام کاربری قبلاً ثبت شده است.');
  });
});
