import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { SharedScheduleItem } from '../SharedSchedulePopup/sharedschedule';

@Component({
  selector: 'app-sharedactivitypopup',
  standalone: true,
  templateUrl: './sharedactivitypopup.html',
  styleUrl: './sharedactivitypopup.css'
})
export class Sharedactivitypopup {

  @Input() item: SharedScheduleItem | null = null;

  @Output() cancelAdd = new EventEmitter<void>();
  @Output() confirmAdd = new EventEmitter<void>();
}
