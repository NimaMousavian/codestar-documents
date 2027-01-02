import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookDetails } from './book-details';
import { provideRouter } from '@angular/router';

describe('BookDetails', () => {
  let component: BookDetails;
  let fixture: ComponentFixture<BookDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookDetails],
    }).compileComponents();

    await TestBed.configureTestingModule({
      imports: [BookDetails],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BookDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
