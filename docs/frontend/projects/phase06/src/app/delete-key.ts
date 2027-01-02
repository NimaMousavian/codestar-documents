import { Directive, output } from '@angular/core';

@Directive({
  selector: '[appDeleteKey]',
  host: {
    tabindex: '0',
    '(keydown.delete)': 'onDeleteKey($event)',
  },
})
export class DeleteKey {
  readonly deleteKey = output<void>();

  onDeleteKey(event: Event) {
    event.preventDefault();
    this.deleteKey.emit();
  }
}
