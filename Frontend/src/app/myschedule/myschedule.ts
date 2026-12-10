import { Component, signal } from "@angular/core";
import {AddActivity} from '../Addactivitypopup/addactivity';

import { Templateschedule } from "../Service/templateschedule";

@Component({

  selector: "app-my-schedule",

  templateUrl: "./myschedule.html",

  styleUrl: "./myschedule.css"

})

export class MySchedule {

  days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  times = [

    "09:30",

    "11:00",

    "12:30",

    "14:00",

    "15:30",

    "17:00",

    "19:30"

  ];

  activities = [

    {

      activityId: 1,

      title: "Activity 1",

      startTime: "2026-04-13T12:30:00",

      endTime: "2026-04-13T14:00:00"

    },

    {

      activityId: 2,

      title: "Activity 2",

      startTime: "2026-04-13T13:00:00",

      endTime: "2026-04-13T14:30:00"

    }

  ];

  conflictsVisible = signal(false);

  hasConflict = signal(false);

  constructor(private templateService: Templateschedule) {}

  showConflicts() {

    this.conflictsVisible.set(!this.conflictsVisible());

    if (this.conflictsVisible()) {

      const schedule = {

        activity: [this.activities[0]]

      };

      this.templateService.checkConflict(

        schedule,

        this.activities[1]

      ).subscribe(result => {

        this.hasConflict.set(result);

      });

    }

  }

}

