import { Component, EventEmitter,Output } from '@angular/core';
import {Addactivity} from "../../Addactivitypopup/addactivity";

@Component({
    imports: [Addactivity ],
  selector: 'app-create-template-schedule',
  styleUrl: './create-template-schedule.css',
  templateUrl: './create-template-schedule.html',
})
export class CreateTemplateSchedule {
  @Output() scheduleChange =new EventEmitter<any[]>();

  addActivityPopupVisible= false;
  selectedSlot:number| null=null;

  selectedActivities: any[][]= Array.from({length:40}, () =>[]);
  openAddActivityPopup(slot:number): void{
    this.selectedSlot = slot;
    this.addActivityPopupVisible= true;


  }
  closeAddActivityPopup(): void{
    this.addActivityPopupVisible= false;
    this.selectedSlot= null
  }
   saveActivities(activities:any[]):void{
    if(this.selectedSlot !==null){
      this.selectedActivities[this.selectedSlot]=activities;
}
    this.closeAddActivityPopup();

     }

   removeActivity(slot:number, activityId: any): void {
  this.selectedActivities[slot]=
    this.selectedActivities[slot]. filter(
      activity=> activity.activityId !== activityId
    );
  this.scheduleChange.emit(this.selectedActivities.flat());
}

}
