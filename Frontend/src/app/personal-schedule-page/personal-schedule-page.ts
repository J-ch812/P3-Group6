import {Component, OnInit, signal} from "@angular/core";
import {PersonalSchedule} from '../Service/PersonalSchedule';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {SearchBar} from '../program-page/search-bar/search-bar';
import {rowIndexFor, mondayOf, dayIndexFor, SLOT_ROWS} from '../Service/schedule-slots';

@Component({
  selector: 'app-my-schedule',
  standalone: true,
  imports: [ProgramHeader, SearchBar],
  templateUrl: './personal-schedule-page.html',
  styleUrl: './personal-schedule-page.css',
})
export class PersonalSchedulePage implements OnInit {
  // Gemmer aktiviteterne fra brugerens personlige skema.
  // Signal opdaterer automatisk visningen, når listen ændres.
  personalScheduleList = signal<any[]>([]);

  //giver adgang til metoderne i personalSchedule.ts i service
  constructor(private personalSchedule: PersonalSchedule) {
  }

  getPersonalSchedule() {
    this.personalSchedule.getPersonalSchedule().subscribe((result: any) => {
      this.personalScheduleList.set(result);
      console.log(result);
    })
  }

  ngOnInit() {

    // Henter brugerens personlige skema.
    this.getPersonalSchedule();
  }

  // Placerer aktiviteterne i brugerens personlige skema.
  getScheduleSlots(): any[][] {

    // laver 40 felter og henetr activiteteren fra signal
    const slots: any[][] = Array.from({length: 80}, () => []);
    const activities = this.personalScheduleList();

    //Finder activitetens dato og sotere den
    const dates = activities.map((a: any) => a.activityDate?.substring(0, 10))
      .filter((d: string | undefined) => !!d).sort();

    //hvis der ikke er en activitet så er feltet tomt
    if (dates.length === 0) {
      return slots;
    }

    const firstDate = mondayOf(dates[0]);

    activities.forEach((activity: any) => {
      const activityDate = activity.activityDate?.substring(0, 10);
      if (!activityDate || !activity.startTime) {
        return;
      }

      const dayIndex = dayIndexFor(activityDate, firstDate)

      //tjekker om activiteten er mellem man -fre
      if (dayIndex < 0 || dayIndex > 4) {
        return;
      }

      //finder actvititens række og placere den
      const rowIndex = rowIndexFor(activity.startTime);
      slots[rowIndex * 5 + dayIndex].push(activity);
    });
    return slots;
  }

  removeActivity(activity: any) {
    this.personalSchedule.removeActivity(activity.activityId).subscribe((result: any) => {
      console.log("Activity clicked:", activity);
      this.getPersonalSchedule();
    })
  }
}

