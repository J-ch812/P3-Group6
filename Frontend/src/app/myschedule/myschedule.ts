
import { Component, signal } from "@angular/core";

import {Addactivity} from '../Addactivitypopup/addactivity';

@Component({
  selector: 'app-my-schedule',
  standalone: true,
  imports: [Addactivity],
  templateUrl: './myschedule.html',
  styleUrl: './myschedule.css',
})
export class Myschedule{
  addActivityPopupVisible= false;
  selectedSlot:number| null=null;
  openAddActivityPopup(slot:number): void{
    this.selectedSlot = slot;
    this.addActivityPopupVisible= true;

  }
  closeAddActivityPopup(): void{
    this.addActivityPopupVisible= false;
    this.selectedSlot= null
  }
}

