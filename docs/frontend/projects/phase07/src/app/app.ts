import {Component, OnInit, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {filter, map, of} from 'rxjs';
import {PostList} from './components/post-list/post-list';
import {Sender} from './components/sender/sender';
import {Receiver} from './components/receiver/receiver';

@Component({
  imports: [RouterOutlet, PostList, Sender, Receiver],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('rxjs');

  observable1 = of(1,2,3,4,5);

  observable2 = of(1,2,3,4,5,6,7,8,9,10)

  transformedObservable2 = this.observable2.pipe(
    filter(x => x % 2 === 0),
    map(x => x * x),
  )

  ngOnInit() {
    this.observable1.subscribe(x => console.log(x));
    this.transformedObservable2.subscribe(x => console.log(x));
  }

}
