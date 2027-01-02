import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DeleteKey } from './delete-key';

@Component({
  imports: [DeleteKey],
  template: `<div appDeleteKey></div>`,
})
class Host {}

describe('DeleteKey', () => {
  it('should create an instance', async () => {
    await TestBed.configureTestingModule({
      imports: [Host],
    }).compileComponents();

    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('div')).toBeTruthy();
  });
});
