import { Component } from '@angular/core';
import {Addactivity} from "../../Addactivitypopup/addactivity";

@Component({
    imports: [Addactivity ],
  selector: 'app-create-template-schedule',
  styleUrl: './create-template-schedule.css',
  templateUrl: './create-template-schedule.html',
})
export class CreateTemplateSchedule {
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
