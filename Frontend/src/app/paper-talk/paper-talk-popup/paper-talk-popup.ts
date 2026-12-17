import {ChangeDetectorRef, Component, Input, Output, EventEmitter} from '@angular/core';
import {PaperTalk} from '../paper-talk';
import {RouterLink} from '@angular/router';
import {Sharedactivitypopup} from '../../sharedactivitypopup/sharedactivitypopup';
import {SharedScheduleItem} from '../../SharedSchedulePopup/sharedschedule';
import {PersonalSchedule} from '../../Service/PersonalSchedule';

@Component({
  imports: [PaperTalk, RouterLink, Sharedactivitypopup],
  selector: 'app-paper-talk-popup',
  styleUrl: './paper-talk-popup.css',
  templateUrl: './paper-talk-popup.html',
})
export class PaperTalkPopup {

  // Får den valgte aktivitet fra my schedule og publised tmeplate
  @Input() activity: any;

  // sender til my schedule at lukke popuppen
  @Output() close = new EventEmitter<void>();

  selectedItem: SharedScheduleItem | null = null;

  constructor(
    private personalSchedule: PersonalSchedule,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  openAddActivity(): void {
    // Convert the activity fields to the compact shape expected by the confirmation popup.
    const activityDate = this.activity.activityDate?.substring(0, 10);
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const day = activityDate
      ? dayNames[new Date(`${activityDate}T00:00:00Z`).getUTCDay()]
      : '';

    this.selectedItem = {
      activityId: this.activity.activityId,
      title: this.activity.title,
      speaker: this.activity.speaker ?? '',
      day,
      startTime: this.activity.startTime?.substring(11, 16) ?? '',
      endTime: this.activity.endTime?.substring(11, 16) ?? '',
      type: 'shared',
      // Keep the original API object for importing the complete activity into the schedule.
      raw: this.activity
    };
  }

  confirmAddActivity(): void {
    if (!this.selectedItem) {
      return;
    }

    // Close the confirmation only after the schedule import succeeds.
    this.personalSchedule.importActivity(this.selectedItem.raw).subscribe({
      next: () => {
        this.selectedItem = null;
        // In zoneless Angular, notify the view after this HTTP callback or the popup stays open until another click.
        this.changeDetectorRef.markForCheck();
      },
      error: (error) => console.error('Could not add activity:', error)
    });
  }
}
