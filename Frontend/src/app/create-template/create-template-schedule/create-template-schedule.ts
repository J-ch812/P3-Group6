import {Component, EventEmitter, Output} from '@angular/core';
import {Addactivity} from "../../Addactivitypopup/addactivity";
import {RemoveActivityPopup} from "../../remove-activity-popup/remove-activity-popup";
import {PaperTalkPopup} from '../../paper-talk/paper-talk-popup/paper-talk-popup';

@Component({
  imports: [Addactivity, RemoveActivityPopup, PaperTalkPopup],
  selector: 'app-create-template-schedule',
  styleUrl: './create-template-schedule.css',
  templateUrl: './create-template-schedule.html',
})
export class CreateTemplateSchedule {
  @Output() scheduleChange = new EventEmitter<any[]>();

  addActivityPopupVisible = false;
  selectedSlot: number | null = null;

  selectedActivities: any[][] = Array.from({length: 80}, () => []);

  // Ids of all activities already in the schedule (prevents duplicates)
  get addedActivityIds(): number[] {
    return this.selectedActivities.flat().map(activity => activity.activityId);
  }

  // Cells are laid out row by row, 5 days (Monday-Friday) per row
  get selectedDayIndex(): number | null {
    return this.selectedSlot === null ? null : this.selectedSlot % 5;
  }

  get selectedRowIndex(): number | null {
    return this.selectedSlot === null ? null : Math.floor(this.selectedSlot / 5);
  }

  openAddActivityPopup(slot: number): void {
    this.selectedSlot = slot;
    this.addActivityPopupVisible = true;
  }

  closeAddActivityPopup(): void {
    this.addActivityPopupVisible = false;
    this.selectedSlot = null;
  }

  saveActivities(activities: any[]): void {
    if (this.selectedSlot !== null) {
      this.selectedActivities[this.selectedSlot] = activities;
    }
    // This was missing: tells create-template about the activities
    this.scheduleChange.emit(this.selectedActivities.flat());
    this.closeAddActivityPopup();
  }

  removeActivity(slot: number, activityId: any): void {
    this.selectedActivities[slot] =
      this.selectedActivities[slot].filter(
        activity => activity.activityId !== activityId
      );
    this.scheduleChange.emit(this.selectedActivities.flat());
  }

  //activity popup
  isPopupOpen = false;
  ChosenActivity: any;

  //activity: any så metoden får den activitet man har trykket på
  togglePopup(activity: any): void {
    this.isPopupOpen = !this.isPopupOpen;
    this.ChosenActivity = activity;
  }

  // Remove Activity-popup
  isRemoveOpen = false;
  ChosenActivityToRemove: any;
  ChosenSlotToRemove: number = 0;

  toggleRemovePopup(slot: number, activity: any): void {
    this.isRemoveOpen = !this.isRemoveOpen;
    this.ChosenSlotToRemove = slot;
    this.ChosenActivityToRemove = activity;
  }
}
