import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({

  selector: 'app-preview-popup',

  imports: [],

  templateUrl: './preview-popup.html',

  styleUrl: './preview-popup.css',

})

export class PreviewPopup {

  @Input() templateTitle: string = '';

  @Output() close = new EventEmitter<void>();

  closePopup(): void {

    this.close.emit();

  }

}
