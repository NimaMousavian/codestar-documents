import {Component, OnDestroy, OnInit, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatListModule} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import {Subscription} from 'rxjs';
import {DataShareService} from '../../services/data-share-service';

@Component({
  imports: [CommonModule,
    MatCardModule,
    MatListModule,
    MatIconModule],
  selector: 'app-receiver',
  styleUrl: './receiver.css',
  templateUrl: './receiver.html',
})
export class Receiver implements OnInit , OnDestroy {
  messages = signal<string[]>([]);

  private subscription!: Subscription;

  constructor(private dataShareService: DataShareService) {
  }

  ngOnInit():void {
    this.subscription = this.dataShareService.message$.subscribe({
      next: data => {
        console.log("received data: ",data);
        this.messages.update(messages => [...messages, data]);
      }
    })
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
