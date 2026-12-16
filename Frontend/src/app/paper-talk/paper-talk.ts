// Importerer Angular-funktionalitet
import {Component, Input, OnInit, signal, TemplateRef} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {DatePipe} from '@angular/common';
import {PersonalSchedule} from '../Service/PersonalSchedule';
import {ShareLink} from '../Service/share-link';

// Importerer servicen, der henter konferencedata fra backenden.
import {Conference} from '../Service/conference';

@Component({
  imports: [DatePipe],
  selector: 'app-paper-talk',
  styleUrl: './paper-talk.css',
  templateUrl: './paper-talk.html',
})
// implements: Klassen skal overholde OnInit-interfacet.
export class PaperTalk implements OnInit {

  // Får den valgte aktivitet fra paper talk popup
  @Input() activity: any;

  // Signal opdaterer automatisk visningen, når listen ændres.
  activityList = signal<any[]>([]);
  personalScheduleList = signal<any[]>([]);


  // Dependency injection: Angular leverer automatisk Conference-servicen.
  // private: Servicen kan kun tilgås direkte inde fra denne klasse.
  //giver adgang til PersonalSchedulePage.ts
  constructor(private personalschedule: PersonalSchedule, private route: ActivatedRoute, private conference: Conference,
              private personalSchedule: PersonalSchedule, private shareLink: ShareLink) {
  }

  ngOnInit() {

    // Henter brugerens personlige skema.
    this.getPersonalSchedule();

    // henter aktiviteten fra papertalk popuppen.
    if (this.activity) {
      this.activityList.set([this.activity]);
    } else {

      //henter Activity id
      this.route.paramMap.subscribe(params => {
        let id = Number(params.get('id'));
        this.getActivity(id);
      })
    }
  }

  //henter Activities fra backend go gemmer den i signal
  getActivity(id: number) {
    this.conference.getActivityById(id).subscribe((result: any) => {
      this.activityList.set([result]);
    })
  }

  getPersonalSchedule() {
    this.personalSchedule.getPersonalSchedule().subscribe((result: any) => {
      this.personalScheduleList.set(result);
    })
  }

  // den allerede er gemt i skemaet
  isImported(activityId: number): boolean {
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
}

