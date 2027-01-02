import { Pipe, PipeTransform } from '@angular/core';
import { Book } from '../../models/book.model';
import { GENRES } from '../models/genres';

@Pipe({
  name: 'genreFilter',
})
export class GenreFilterPipe implements PipeTransform {
  transform(books: Book[] | null, genre: string): Book[] {
    if (!books) {
      return [];
    }

    if (genre === '') {
      return books;
    }

    if (!genre) {
      return [];
    }

    return books.filter((book: Book) => book.genre === genre);
  }
}
