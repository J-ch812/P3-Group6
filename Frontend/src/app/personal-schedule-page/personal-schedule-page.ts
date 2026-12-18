import {Component, OnInit, signal} from "@angular/core";
import {ActivatedRoute} from '@angular/router';
import {PersonalSchedule} from '../Service/PersonalSchedule';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {RemoveActivityPopup} from '../remove-activity-popup/remove-activity-popup';
import {PaperTalkPopup} from '../paper-talk/paper-talk-popup/paper-talk-popup';
import {Sharedschedulepopup} from '../SharedSchedulePopup/sharedschedule';
import {PersonalScheduleNavigation} from './personal-schedule-navigation/personal-schedule-navigation';
import {rowIndexFor, mondayOf, dayIndexFor, SLOT_ROWS} from '../Service/schedule-slots';

@Component({
  selector: 'app-my-schedule',
  standalone: true,
  imports: [ProgramHeader, PersonalScheduleNavigation, PaperTalkPopup, RemoveActivityPopup, Sharedschedulepopup],
  templateUrl: './personal-schedule-page.html',
  styleUrl: './personal-schedule-page.css',
})
export class PersonalSchedulePage implements OnInit {
  // Gemmer aktiviteterne fra brugerens personlige skema.
  // Signal opdaterer automatisk visningen, når listen ændres.
  personalScheduleList = signal<any[]>([]);
  conflictingIds = signal<number[]>([]);
  scheduleLoaded = signal(false);
  isPreviewOpen = signal(false);
  sharedScheduleActivities = signal<any[] | null>(null);
  sharedScheduleError = signal('');

  //giver adgang til metoderne i service
  constructor(private personalSchedule: PersonalSchedule, private route: ActivatedRoute) {
  }

  getPersonalSchedule() {

    //henter brugerens personlig skema og gemmer den i personalScheduleList
    // Kalder på metoden conflictingIds() hvor den gemmer activiteterne der erinde i den
    this.personalSchedule.getPersonalSchedule().subscribe((result: any) => {
      this.personalScheduleList.set(result);
      this.scheduleLoaded.set(true);
      this.getConflictingActivityIds();
    })
  }

  ngOnInit() {
    // Read the shared schedule from the fragment; unlike a query string, it is not sent in the HTTP request.
    this.route.fragment.subscribe(() => {
      const fragment = new URLSearchParams(window.location.hash.slice(1));
      const schedule = fragment.get('schedule');
      if (schedule === null) {
        // A regular visit has no shared preview to open.
        this.sharedScheduleActivities.set(null);
        this.isPreviewOpen.set(false);
        return;
      }

      let activities: unknown;
      try {
        activities = JSON.parse(schedule);
      } catch (error) {
        // Do not open a broken preview if the link data is missing or malformed.
        console.error('Invalid shared schedule link:', error);
        this.sharedScheduleActivities.set(null);
        this.sharedScheduleError.set('This schedule preview link is invalid.');
        this.isPreviewOpen.set(false);
        return;
      }

      if (!Array.isArray(activities)) {
        console.error('Invalid shared schedule link: expected an array.');
        this.sharedScheduleActivities.set(null);
        this.sharedScheduleError.set('This schedule preview link is invalid.');
        this.isPreviewOpen.set(false);
        return;
      }

      // Valid shared data opens the same popup used by template previews.
      this.sharedScheduleActivities.set(activities);
      this.sharedScheduleError.set('');
      this.isPreviewOpen.set(true);
    });

    // Henter brugerens personlige skema.
    this.getPersonalSchedule();
  }

  closePreview(): void {
    this.isPreviewOpen.set(false);
  }

  closeActivityPopup(): void {
    this.isPopupOpen = false;
    // The activity popup can add or remove this activity directly through the schedule service.
    // Reload the schedule when it closes so the grid receives the latest list from the server.
    // getPersonalSchedule also recalculates conflicts, keeping the activity colors up to date.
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

  //activity popup
  isPopupOpen = false;
  ChosenActivity: any;

  //activity: any så metoden får den activitet man har trykket på
  togglePopup(activity: any): void {
    this.isPopupOpen = !this.isPopupOpen;
    this.ChosenActivity = activity;
  }

  //remove-activity popup
  isRemoveOpen = false;
  ChosenActivityToRemove: any;

  //activity: any så metoden får den activitet man har trykket på
  toggleRemovePopup(activity: any): void {
    this.isRemoveOpen = !this.isRemoveOpen;
    this.ChosenActivityToRemove = activity;
  }

  // Bestemmer, om konflikter skal fremhæves.
  // true: Konflikter fremhæves  som standard.
  showConflicts: boolean = true;

  onConflictsChange(showConflicts: boolean): void {
    this.showConflicts = showConflicts;
  }

  // Finder ID'er på aktiviteter, der overlapper hinanden.
  getConflictingActivityIds(): void {

    const activities = this.personalScheduleList();

    // nulstiller listen med konflict
    this.conflictingIds.set([]);

    // Gennemgår alle aktiviteter.
    for (const activity of activities) {


      // kald er på checkConflict() fra backend og sender activity
      //subscribe() venter på svar og resulat akn endne være true eller false
      this.personalSchedule.checkConflict(activity).subscribe(result => {

        if (result) {

          //Gemmer og update() den nye liste, hvis der er konflit
          this.conflictingIds.update(ids => [...ids, activity.activityId]);

        }
      });
    }
  }
}

