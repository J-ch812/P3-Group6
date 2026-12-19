import { ChangeDetectorRef, Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../Service/conference';
import { dayIndexFor, mondayOf, rowIndexFor } from '../Service/schedule-slots';

@Component({
  selector: 'app-add-activity',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './addactivity.html',
  styleUrl: './addactivity.css',
})
export class Addactivity implements OnInit {
  @Input() initialSelected: any[] = [];
  @Input() maxSelection = 2;
  // The schedule cell that was clicked (0 = Monday, 0 = first row). null = show all activities
  @Input() dayIndex: number | null = null;
  @Input() rowIndex: number | null = null;

  // Activities already added elsewhere in the schedule, so they can't be picked again
  @Input() excludedIds: number[] = [];

  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  searchQuery = '';
  loading = false;
  errorMessage = '';
  selectedActivities: any[] = [];
  activities: any[] = [];

  constructor(private conference: Conference, private changeDetectorRef: ChangeDetectorRef) {
  }

  ngOnInit(): void {
    this.selectedActivities = [...this.initialSelected];
    this.loading = true;

    this.conference.getConference().subscribe({
      next: (data) => {
        const allActivities = (data.programSchedule.session ?? [])
          .flatMap(session => session.activity ?? []);

        // Monday of the conference week
        const monday = mondayOf(data.startDateTime);

        // Keep activities not already added and matching any selected day/time.
        // This combined predicate is equivalent to the previous sequence of if checks
        // that returned false as soon as an activity was excluded or mismatched. Keeping
        // the rules in one predicate makes it easier to see the full filter in one place.
        this.activities = allActivities.filter(activity =>
          !this.excludedIds.includes(activity.activityId) &&
          (this.dayIndex === null || dayIndexFor(activity.activityDate, monday) === this.dayIndex) &&
          (this.rowIndex === null || rowIndexFor(activity.startTime) === this.rowIndex)
        );

        this.loading = false;
        // Refresh the view now so the activities appear without another user interaction.
        this.changeDetectorRef.markForCheck();
      },
      error: (error) => {
        console.error('Could not load activities:', error);
        this.errorMessage = 'Could not load activities. Please try again.';
        this.loading = false;
        this.changeDetectorRef.markForCheck();
      },
    });
  }

  get filteredActivities() {
    return this.activities.filter((activity) =>
      activity.title.toLowerCase().includes(this.searchQuery.toLowerCase()),
    );
  }

  isSelected(activity: any): boolean {
    return this.selectedActivities.some((selected) => selected.activityId === activity.activityId);
  }

  get limitReached(): boolean {
    return this.selectedActivities.length >= this.maxSelection;
  }

  toggleActivity(activity: any, checked: boolean): void {
    if (checked) {
      if (!this.isSelected(activity) && !this.limitReached) {
        this.selectedActivities = [...this.selectedActivities, activity];
      }
    } else {
      this.selectedActivities = this.selectedActivities.filter(
        (selected) => selected.activityId !== activity.activityId,
      );
    }
  }

  formatTime(time: string): string {
    return new Date(time).toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  saveActivity(): void {
    this.save.emit(this.selectedActivities);
  }
}
