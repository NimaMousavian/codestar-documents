import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Profile } from './profile';
import { AuthService } from '../../services/auth';

describe('ProfileComponent', () => {
  let component: Profile;
  let fixture: ComponentFixture<Profile>;
  let currentUserSignal: ReturnType<typeof signal<string | null>>;

  beforeEach(async () => {
    currentUserSignal = signal<string | null>('ali_rezaei');

    await TestBed.configureTestingModule({
      imports: [Profile],
      providers: [
        {
          provide: AuthService,
          useValue: {
            currentUser: currentUserSignal.asReadonly(),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the current logged-in username', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('پروفایل کاربری');
    expect(text).toContain('ali_rezaei');
  });

  it('should update displayed username when currentUser signal changes', () => {
    currentUserSignal.set('sara_m');
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('sara_m');
  });
});
