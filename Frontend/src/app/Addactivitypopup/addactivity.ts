import {Component, EventEmitter, Input, Output, OnInit} from "@angular/core";
import { DatePipe } from "@angular/common";
import { Conference } from "../Service/conference";

@Component({
  selector: "app-add-activity",
  standalone: true,
  imports: [DatePipe],
  templateUrl: "./addactivity.html",
  styleUrl: "./addactivity.css"
})

export class Addactivity implements OnInit {
  @Input() initialSelected: any[] = [];
  @Input() maxSelection = 2;

  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  searchQuery = "";
  loading = false;
  errorMessage = "";
  selectedActivities: any[] = [];
  activities: any[] = [];

  constructor(private conference: Conference) {}

  ngOnInit(): void {
    this.selectedActivities = [...this.initialSelected];
    this.loading = true;

    this.conference.getConference().subscribe({
      next: (data) => {
        const sessions: any[] = data.programSchedule.session ?? [];

        // Tilføjer speaker på hver aktivitet (fra aktiviteten selv eller dens session)
        this.activities = (data.programSchedule.activity ?? []).map(activity => ({
          ...activity,
          speaker: activity.speaker || this.findSpeaker(activity, sessions)
        }));

        this.loading = false;
      },
      error: (error) => {
        console.error("Could not load activities:", error);
        this.errorMessage = "Could not load activities. Please try again.";
        this.loading = false;
      }
    });
  }

  private findSpeaker(activity: any, sessions: any[]): string {
    const session = sessions.find(s =>
      (s.activity ?? []).some((a: any) => a.activityId === activity.activityId)
    );
    return session?.speaker ?? "";
  }

  get filteredActivities() {
    return this.activities.filter(activity =>
      activity.title.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  isSelected(activity: any): boolean {
    return this.selectedActivities.some(
      selected => selected.activityId === activity.activityId
    );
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
        selected => selected.activityId !== activity.activityId
      );
    }
  }

  formatTime(time: string): string {
    return new Date(time).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  saveActivity(): void {
    this.save.emit(this.selectedActivities);
  }
}
