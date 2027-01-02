import { Component, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { BookList } from './book-list/book-list';
import { MatDialog } from '@angular/material/dialog';
import { BookService } from './services/book';
import { DialogBookForm } from './dialog-book-form/dialog-book-form';

@Component({
  imports: [RouterOutlet, Navbar, BookList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Book Collection Manager');

  private dialog = inject(MatDialog);
  private bookService = inject(BookService);

  onAddBook() {
    const dialogRef = this.dialog.open(DialogBookForm, {
      width: '450px',
      data: null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.bookService.addBook(result);
      }
    });
  }
}
