import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogBookForm } from './dialog-book-form';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('DialogBookForm', () => {
  let component: DialogBookForm;
  let fixture: ComponentFixture<DialogBookForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogBookForm],
    }).compileComponents();

    await TestBed.configureTestingModule({
      imports: [DialogBookForm],
      providers: [
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: MAT_DIALOG_DATA, useValue: null },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogBookForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
