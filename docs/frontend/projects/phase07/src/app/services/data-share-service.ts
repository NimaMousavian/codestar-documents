import {Injectable, Service} from '@angular/core';
import {Subject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataShareService {

  private messageSubject = new Subject<string>();

  message$ = this.messageSubject.asObservable();

  sendMessage(message:string): void {
    this.messageSubject.next(message);
  }
}
