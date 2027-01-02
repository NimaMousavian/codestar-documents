import { Component, inject } from '@angular/core';
import { BookService } from '../services/book';
import { MatButton } from '@angular/material/button';
import { BookCard } from '../book-card/book-card';
import { Book } from '../../models/book.model';
import { MatDialog } from '@angular/material/dialog';
import { DialogBookForm } from '../dialog-book-form/dialog-book-form';
import { GENRES } from '../models/genres';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { GenreFilterPipe } from '../pipes/genre-filter-pipe';

@Component({
  imports: [BookCard, FormsModule, MatFormFieldModule, MatSelectModule, GenreFilterPipe],
  selector: 'app-book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {
  private bookService = inject(BookService);
  readonly dialog = inject(MatDialog);

  books = this.bookService.books;
  booksCount = this.bookService.booksCount;
  genres = GENRES;
  selectedGenre = '';

  onDeleteBook(id: string) {
    this.bookService.deleteBook(id);
  }

  onEditBook(book: Book) {
    this.openDialog( book);
  }

  openAddBook() {
    this.openDialog();
  }

  openDialog(book?: Book): void {
    const dialogRef = this.dialog.open(DialogBookForm, {
      width: '450px',
      data: book ?? null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) {
        return;
      }

      if (book) {
        this.bookService.updateBook(result);
      } else {
        this.bookService.addBook(result);
      }
    });
  }
}
