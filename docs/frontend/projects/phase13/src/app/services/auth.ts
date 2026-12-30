import { computed, inject, Injectable, Service, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  username: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly router = inject(Router);
  private readonly userskey = 'practice_users_v1';
  private readonly sessionKey = 'practice_current_user_v1';

  private readonly currentUserSignal = signal<string | null>(localStorage.getItem(this.sessionKey));

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.currentUserSignal());

  private getUsers(): User[] {
    const raw = localStorage.getItem(this.userskey);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as User[];
    } catch {
      return [];
    }
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem(this.userskey, JSON.stringify(users));
  }

  register(username: string, password: string): { ok: boolean; message?: string } {
    const normalizedUsername = username.trim();
    if (!normalizedUsername || !password) {
      return { ok: false, message: 'نام کاربری و رمز عبور الزامی است.' };
    }

    const users = this.getUsers();
    const exist = users.some(
      (user) => user.username.toLocaleLowerCase() === normalizedUsername.toLocaleLowerCase(),
    );

    if (exist) {
      return { ok: false, message: 'این نام کاربری قبلاً ثبت شده است.' };
    }

    users.push({ username: normalizedUsername, password });
    this.saveUsers(users);

    localStorage.setItem(this.sessionKey, normalizedUsername);
    this.currentUserSignal.set(normalizedUsername);
    this.router.navigate(['/']);
    return { ok: true };
  }

  login(username: string, password: string): { ok: boolean; message?: string } {
    const normalizedUsername = username.trim();
    const users = this.getUsers();
    const mathed = users.find(
      (user) =>
        user.username.toLocaleLowerCase() === normalizedUsername.toLocaleLowerCase() &&
        user.password === password,
    );

    if (!mathed) {
      return { ok: false, message: 'نام کاربری یا رمز عبور اشتباه است.' };
    }

    localStorage.setItem(this.sessionKey, mathed.username);
    this.currentUserSignal.set(mathed.username);
    this.router.navigate(['/']);
    return { ok: true };
  }

  logout(): void {
    localStorage.removeItem(this.sessionKey);
    this.currentUserSignal.set(null);
    this.router.navigate(['/login']);
  }
}
