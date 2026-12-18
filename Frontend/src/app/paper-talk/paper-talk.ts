// Importerer Angular-funktionalitet
import {Component, EventEmitter, Input, OnInit, OnChanges, Output, signal, SimpleChanges} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {DatePipe, Location} from '@angular/common';
import {PersonalSchedule} from '../Service/PersonalSchedule';
import {ShareLink} from '../Service/share-link';

// Importerer servicen, der henter konferencedata fra backenden.
import {Conference} from '../Service/conference';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {MatIconModule} from '@angular/material/icon';

@Component({
  imports: [DatePipe, ProgramHeader, MatIconModule, RouterLink],
  selector: 'app-paper-talk',
  styleUrl: './paper-talk.css',
  templateUrl: './paper-talk.html',
})
// implements: Klassen skal overholde OnInit-interfacet.
export class PaperTalk implements OnInit, OnChanges {

  // Får den valgte aktivitet fra paper talk popup
  @Input() activity: any;
  // The compact popup omits the page header, sessions, similar activities, and comments.
  @Input() popupView = false;
  // When the popup sets this, use its latest status instead of waiting for this view's schedule request.
  @Input() scheduleContainsActivity: boolean | null = null;
  // After this view checks the schedule, send the result to the popup so its Add button stays in sync.
  @Output() scheduleStatusChange = new EventEmitter<boolean>();

  // Signal gemmer opdaterer automatisk visningen, når listen ændres.
  activityList = signal<any[]>([]);
  personalScheduleList = signal<any[]>([]);
  sessionList = signal<any[]>([]);
  similarActivityList = signal<any[]>([]);

  // Dependency injection: Angular leverer automatisk Conference-servicen.
  // private: Servicen kan kun tilgås direkte inde fra denne klasse.
  //giver adgang til PersonalSchedulePage.ts
  constructor(private personalschedule: PersonalSchedule, private route: ActivatedRoute, private conference: Conference,
              private personalSchedule: PersonalSchedule, private shareLink: ShareLink, private location: Location,
              private router: Router) {
  }

  ngOnInit() {

    // Henter brugerens personlige skema.
    this.getPersonalSchedule();

    // henter aktiviteten fra papertalk popuppen, derfor skriver vi this.activity
    if (this.activity) {
      this.activityList.set([this.activity]);
      this.getSession(this.activity.activityId);
      this.getSimilarActivity(this.activity);
    } else {

      //henter Activity id fra backend derfor er det kun (id) url
      this.route.paramMap.subscribe(params => {
        let id = Number(params.get('id'));
        // Start each activity page at the top when navigating between talks.
        window.scrollTo(0, 0);
        this.getActivity(id);
        this.getSession(id);

      })
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['activity'] && !changes['activity'].firstChange && changes['activity'].currentValue) {
      const activity = changes['activity'].currentValue;
      this.activityList.set([activity]);
      this.getSession(activity.activityId);
      this.getSimilarActivity(activity);
    }
  }

  //henter Activities fra backend go gemmer den i signal
  getActivity(id: number) {
    this.conference.getActivityById(id).subscribe((result: any) => {
      this.activityList.set([result]);
      this.getSimilarActivity(result);
    })
  }

  getPersonalSchedule() {
    this.personalSchedule.getPersonalSchedule().subscribe((result: any) => {
      // Accept both schedule response formats before checking whether this activity is included.
      const activities = Array.isArray(result)
        ? result
        : (Array.isArray(result?.activity) ? result.activity : []);
      this.personalScheduleList.set(activities);
      if (this.activity) {
        // Send the fresh result to the popup after an add or removal, updating both buttons right away.
        const isImported = activities.some((item: any) => item.activityId === this.activity.activityId);
        this.scheduleStatusChange.emit(isImported);
      }
    })
  }

  // den allerede er gemt i skemaet
  isImported(activityId: number): boolean {
    // The popup's status changes as soon as an add succeeds, before this component reloads its schedule.
    if (activityId === this.activity?.activityId && this.scheduleContainsActivity !== null) {
      return this.scheduleContainsActivity;
    }
    // On the full activity page there is no popup status, so use the schedule list loaded by this component.
    return this.personalScheduleList().some(item => item.activityId === activityId);
  }

  toggleButton(activity: any) {
    if (this.isImported(activity.activityId)) {
      this.personalSchedule.removeActivity(activity.activityId).subscribe((result: any) => {
        this.getPersonalSchedule();
      });
    } else {
      this.personalSchedule.importActivity(activity).subscribe((result: any) => {
        this.getPersonalSchedule()
      });
    }

  }

  // The activity detail route is the shareable page for the current activity.
  shareActivity(activity: any): void {
    void this.shareLink.copy(`/paper-talk/${activity.activityId}`);
  }

  openActivity(activityId: number): void {
    void this.router.navigate(['/paper-talk', activityId]);
  }

  goBack(): void {
    this.location.back();
  }

  getSession(activityId: number) {
    this.conference.getConference().subscribe(result => {
      for (const session of result.programSchedule.session) {

        if (session.activity.some(item => item.activityId === activityId)) {
          this.sessionList.set([session]);
        }
      }
    })
  }

  getSimilarActivity(activity: any) {
    this.conference.getActivities().subscribe((result: any) => {
      const similarActivityList: any[] = [];
      const activityThemes = Array.isArray(activity.theme)
        ? activity.theme
        : (activity.theme ? [activity.theme] : []);

      for (const item of (Array.isArray(result) ? result : [])) {
        if (item.activityId === activity.activityId) {
          continue;
        }

        const itemThemes = Array.isArray(item.theme)
          ? item.theme
          : (item.theme ? [item.theme] : []);

        if (activityThemes.some((theme: string) => itemThemes.includes(theme))) {
          similarActivityList.push(item);
        }
      }
      // Gemmer listen i signalet.
      // Limit the display to the first 10 matches, preserving the API order.
      this.similarActivityList.set(similarActivityList.slice(0, 10));
    })
  }

}

