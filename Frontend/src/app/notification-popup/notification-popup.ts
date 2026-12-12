import {Component, Input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-notification-popup',
  styleUrl: './notification-popup.css',
  templateUrl: './notification-popup.html',
})

export class NotificationPopup {
  @Input() message: string = "";

}
