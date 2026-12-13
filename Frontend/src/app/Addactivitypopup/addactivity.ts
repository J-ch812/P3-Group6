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
  selectedActivities: any[] = [];
  activities: any[] = [];

  constructor(private conference: Conference) {}

  ngOnInit(): void {
    this.loading = true;

    this.conference.getConference().subscribe({
      next: (data) => {
        this.activities = data.programSchedule.activity??[];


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


  isSelected(activity: any): boolean {
    return this.selectedActivities.some(
    selected=> selected.activity.Id==activity.activityID
  ) ;
  }
  toggleActivity(activity:any,checked:boolean):void{
    if(checked){
      if(checked){
        if(!this.isSelected(activity)){
          this.selectedActivities.push(activity);
        }
      } else{
        this.selectedActivities= this.selectedActivities.filter(
          selected=> selected.activityId!==activity.activity.id
        );
      }
    }
}

  formatTime(time: string): string {
    return new Date(time).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  saveActivity(): void {
   if (this.selectedActivities.length > 0){
     this.save.emit(this.selectedActivities);
    }

}

}
