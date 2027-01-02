import { Component, inject, OnInit } from '@angular/core';
import { BookList } from '../book-list/book-list';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookService } from '../services/book';
import { Book } from '../../models/book.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-book-details',
  styleUrl: './book-details.css',
  templateUrl: './book-details.html',
})
export class BookDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);

  book: Book | undefined;
  missingId = false;

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');

      if (!id) {
        this.missingId = true;
        this.book = undefined;
        return;
      }
      this.missingId = false;
      this.book = this.bookService.getBookById(id);
    });
  }
}
