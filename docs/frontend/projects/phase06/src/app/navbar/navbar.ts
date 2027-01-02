import { Component, input, output } from '@angular/core';
import {  MatButtonModule } from '@angular/material/button';
import {MatCardModule } from '@angular/material/card';
import { BookService } from '../services/book';

@Component({
  imports: [MatButtonModule, MatCardModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  readonly heading = input.required<string>();
  readonly addBook = output<void>();

  onAddBook() {
    this.addBook.emit();
  }
}


