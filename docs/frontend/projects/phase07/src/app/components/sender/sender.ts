import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {DataShareService} from '../../services/data-share-service';

@Component({
  imports: [FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule],
  selector: 'app-sender',
  styleUrl: './sender.css',
  templateUrl: './sender.html',
})
export class Sender {
  message = "";

  constructor(private dataShareService: DataShareService) {
  }

  send(): void {
    if (this.message.trim()) {
      this.dataShareService.sendMessage(this.message.trim());
      this.message = "";
    }
  }
}
