import { Routes } from '@angular/router';
import { BookList } from './book-list/book-list';
import { BookDetails } from './book-details/book-details';

export const routes: Routes = [
  { path: '', component: BookList },
  { path: 'books/:id', component: BookDetails },
];
