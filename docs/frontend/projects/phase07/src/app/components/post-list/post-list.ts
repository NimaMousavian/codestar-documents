import {Component, OnInit, signal} from '@angular/core';
import {DataService, Post} from '../../services/data-service';
import {CommonModule} from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatListModule} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';

@Component({
  imports: [CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatListModule,
    MatIconModule,
    MatButtonModule],
  selector: 'app-post-list',
  styleUrl: './post-list.css',
  templateUrl: './post-list.html',
})
export class PostList implements OnInit {

  posts = signal<Post[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private dataService: DataService) {
  }

  ngOnInit():void {
    this.dataService.getData().subscribe({
      next: (data: Post[]) => {
        console.log(data);
        this.posts.set(data);
        this.loading.set(false);
        },
      error: (error) => {
        this.error.set('خطا در دریافت داده‌ها');
        this.loading.set(false);
        console.error(error);
      }
    })
  }
}
