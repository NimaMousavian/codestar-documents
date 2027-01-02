import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookCard } from './book-card';
import { provideRouter } from '@angular/router';

describe('BookCard', () => {
  let component: BookCard;
  let fixture: ComponentFixture<BookCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BookCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('book', {
      id: '1',
      title: 'نمونه',
      author: 'نویسنده',
      genre: 'رمان',
      publicationDate: '2024-01-15',
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
