import { Component, EventEmitter, Output } from '@angular/core';
import {Addactivity} from "../../Addactivitypopup/addactivity";

@Component({
  imports: [Addactivity],
  selector: 'app-create-template-schedule',
  styleUrl: './create-template-schedule.css',
  templateUrl: './create-template-schedule.html',
})
export class CreateTemplateSchedule {
  @Output() scheduleChange = new EventEmitter<any[]>();

  addActivityPopupVisible = false;
  selectedSlot: number | null = null;

  selectedActivities: any[][] = Array.from({length: 40}, () => []);

  // Ids of all activities already in the schedule (prevents duplicates)
  get addedActivityIds(): number[] {
    return this.selectedActivities.flat().map(activity => activity.activityId);
  }

  // Cells are laid out row by row, 5 days (Mon-Fri) per row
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
}
