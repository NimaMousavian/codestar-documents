import { TestBed } from '@angular/core/testing';
import { Book } from '../../models/book.model';
import { BookService } from './book';

describe('BookService', () => {
  let service: BookService;

  const sampleBook: Omit<Book, 'id'> = {
    title: 'بوف کور',
    author: 'صادق هدایت',
    genre: 'رمان',
    publicationDate: '1937-01-01',
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a book', () => {
    service.addBook(sampleBook);

    expect(service.booksCount()).toBe(1);
    expect(service.books()[0].title).toBe('بوف کور');
    expect(service.books()[0].author).toBe('صادق هدایت');
    expect(service.books()[0].genre).toBe('رمان');
    expect(service.books()[0].id).toBeTruthy();
  });

  it('should update a book', () => {
    service.addBook(sampleBook);
    const addedBook = service.books()[0];

    service.updateBook({
      ...addedBook,
      title: 'سگ ولگرد',
    });

    expect(service.booksCount()).toBe(1);
    expect(service.getBookById(addedBook.id)?.title).toBe('سگ ولگرد');
  });

  it('should delete a book', () => {
    service.addBook(sampleBook);
    const addedBook = service.books()[0];

    service.deleteBook(addedBook.id);

    expect(service.booksCount()).toBe(0);
    expect(service.getBookById(addedBook.id)).toBeUndefined();
  });
});
