import { Component, EventEmitter, Output, OnInit } from "@angular/core";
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

  @Output() close = new EventEmitter<void>();
  @Output() save= new EventEmitter<any>();

  searchQuery = "";
  loading = false;
  errorMessage = "";
  selectedActivity: any = null;
  activities: any[] = [];

  constructor(private conference: Conference) {}

  ngOnInit(): void {
    this.loading = true;

    this.conference.getConference().subscribe({
      next: (data) => {
        const sessions = data.programSchedule.session;

        this.activities = sessions.flatMap((session: any) =>
          session.activity.map((activity: any) => ({
            ...activity,
            speaker: session.speaker
          }))
        );

        this.loading = false;
      },
      error: (error) => {
        console.error("Could not load activities:", error);
        this.errorMessage = "Could not load activities. Please try again.";
        this.loading = false;
      }
    });
  }

  get filteredActivities() {
    return this.activities.filter(activity =>
      activity.title.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  selectActivity(activity: any): void {
    this.selectedActivity = activity;
  }

  formatTime(time: string): string {
    return new Date(time).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  saveActivity(): void {
   if (this.selectedActivity){
     this.save.emit(this.selectedActivity);
    }
  }
}
