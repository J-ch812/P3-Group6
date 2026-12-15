import {Component, EventEmitter, Output} from '@angular/core';
import {Location} from '@angular/common';

@Component({
  imports: [],
  selector: 'app-remove-activity-popup',
  styleUrl: './remove-activity-popup.css',
  templateUrl: './remove-activity-popup.html',
})
export class RemoveActivityPopup {

  // sender til my schedule at lukke popuppen og fjerne valgte activitet
  @Output() close = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();
}
