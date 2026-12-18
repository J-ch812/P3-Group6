import {ChangeDetectorRef, Component, Input, Output, EventEmitter, OnInit, signal} from '@angular/core';
import {PaperTalk} from '../paper-talk';
import {RouterLink} from '@angular/router';
import {Sharedactivitypopup} from '../../sharedactivitypopup/sharedactivitypopup';
import {RemoveActivityPopup} from '../../remove-activity-popup/remove-activity-popup';
import type {SharedScheduleItem} from '../../SharedSchedulePopup/sharedschedule';
import {PersonalSchedule} from '../../Service/PersonalSchedule';

@Component({
  imports: [PaperTalk, RouterLink, Sharedactivitypopup, RemoveActivityPopup],
  selector: 'app-paper-talk-popup',
  styleUrl: './paper-talk-popup.css',
  templateUrl: './paper-talk-popup.html',
})
export class PaperTalkPopup implements OnInit {

  // Får den valgte aktivitet fra my schedule og publised tmeplate
  @Input() activity: any;

  // sender til my schedule at lukke popuppen
  @Output() close = new EventEmitter<void>();

  selectedItem: SharedScheduleItem | null = null;
  // This keeps the remove confirmation open until the user confirms or cancels it.
  removeActivityPopupOpen = false;
  // Both the Add/Remove button and the clock icon use this status.
  activityIsImported = signal(false);
  // Keep the schedule action hidden until the check tells us whether to show Add or Remove.
  scheduleStatusLoaded = signal(false);

  constructor(
    private personalSchedule: PersonalSchedule,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.refreshScheduleStatus();
  }

  // Read the latest schedule so the popup shows the right action for this activity.
  private refreshScheduleStatus(): void {
    this.personalSchedule.getPersonalSchedule().subscribe({
      next: (schedule: any) => {
        // The service can return either the activity list directly or inside an "activity" field.
        const activities = Array.isArray(schedule)
          ? schedule
          : (Array.isArray(schedule?.activity) ? schedule.activity : []);
        // Compare IDs because the popup only needs to know whether this activity is already present.
        this.activityIsImported.set(activities.some((item: any) => item.activityId === this.activity.activityId));
        this.scheduleStatusLoaded.set(true);
      },
      // Leave the action button hidden if we cannot confirm the activity's status.
      error: (error) => console.error('Could not load my schedule:', error)
    });
  }

  // The details view sends this after it loads, adds, or removes an activity.
  // Store that result here so the header button and the clock icon always show the same status.
  onScheduleStatusChange(isImported: boolean): void {
    this.activityIsImported.set(isImported);
    this.scheduleStatusLoaded.set(true);
  }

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

    // Wait for the server to confirm the add before closing either popup.
    this.personalSchedule.importActivity(this.selectedItem.raw).subscribe({
      next: () => {
        this.selectedItem = null;
        // The successful response confirms the activity was added, so update both buttons immediately.
        this.activityIsImported.set(true);
        this.scheduleStatusLoaded.set(true);
        // In zoneless Angular, notify the view after this HTTP callback or the popup stays open until another click.
        this.changeDetectorRef.markForCheck();
        // The parent listens for this event and returns the user to the schedule.
        this.close.emit();
      },
      // On failure, keep both popups open so the user can try again or cancel.
      error: (error) => console.error('Could not add activity:', error)
    });
  }

  openRemoveActivity(): void {
    // Opening the confirmation does not remove anything from the schedule yet.
    this.removeActivityPopupOpen = true;
  }

  confirmRemoveActivity(): void {
    // Remove by activity ID only after the user confirms in the removal popup.
    this.personalSchedule.removeActivity(this.activity.activityId).subscribe({
      next: () => {
        // Close the confirmation and update the shared status only after removal succeeds.
        // This switches the clock icon back to Add before the activity popup closes.
        this.removeActivityPopupOpen = false;
        this.activityIsImported.set(false);
        this.scheduleStatusLoaded.set(true);
        this.changeDetectorRef.markForCheck();
        // The parent listens for this event and returns the user to the schedule.
        this.close.emit();
      },
      // On failure, keep both popups open and leave the activity marked as saved.
      error: (error) => console.error('Could not remove activity:', error)
    });
  }
}
