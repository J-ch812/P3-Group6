import {Component, Input, Output, OnInit, signal, EventEmitter} from '@angular/core';
import type {Session} from '../program-page';
import {DatePipe} from '@angular/common';

// Importerer RouterLink, som bruges til navigation mellem sider.
import {Router, RouterLink} from '@angular/router';
import {PersonalSchedule} from '../../Service/PersonalSchedule';
import {ShareLink} from '../../Service/share-link';
import {firstValueFrom} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';

@Component({
  imports: [DatePipe, RouterLink, MatIconModule],
  selector: 'app-session-card',
  styleUrl: './session-card.css',
  templateUrl: './session-card.html',
})

export class SessionCard implements OnInit {

  personalScheduleList = signal<any[]>([]);

  // Giver ProgramPage besked, når brugerens personlige skema ændres.
  @Output() scheduleChanged = new EventEmitter<void>();

  // Dependency injection: Angular leverer automatisk Conference-servicen.
  // private: Servicen kan kun tilgås direkte inde fra denne klasse.
  constructor(private personalschedule: PersonalSchedule, private router: Router, private shareLink: ShareLink) {
  }

  ngOnInit(): void {

    // Henter brugerens personlige skema.
    this.getPersonalSchedule();
  }

  getPersonalSchedule() {
    this.personalschedule.getPersonalSchedule().subscribe((result: any) => {
      this.personalScheduleList.set(result);
    })
  }

  // den allerede er gemt i skemaet -- every() cheaker om 1 item opfylder kraverne
  isImported(activityId: number): boolean {
    return this.personalScheduleList().some(item => item.activityId === activityId);
  }

  // den allerede er gemt i skemaet -- every() cheaker om alle opfylder kraverne
  isSessionImported(): boolean {
    return this.session.activity.every(activity => this.isImported(activity.activityId));
  }

  toggleButton(activity: any) {
    if (this.isImported(activity.activityId)) {
      this.personalschedule.removeActivity(activity.activityId).subscribe((result: any) => {
        this.getPersonalSchedule();

        // giver program page besked på ændingen
        this.scheduleChanged.emit();

      });
    } else {
      this.personalschedule.importActivity(activity).subscribe((result: any) => {
        this.getPersonalSchedule()

        // giver program page besked på ændingen
        this.scheduleChanged.emit();
      });
    }
  }

  async toggleSessionButton() {

    const isimported = this.isSessionImported();

    for (const activity of this.session.activity) {
      if (isimported) {
        await firstValueFrom(
          this.personalschedule.removeActivity(activity.activityId)
        );
      } else if (!this.isImported(activity.activityId)) {
        await firstValueFrom(
          this.personalschedule.importActivity(activity)
        );
      }
    }
    this.getPersonalSchedule()
  }

  // @Input(): Modtager den filtrerede session fra ProgramPage.
  // required: true betyder, at en session skal modtages.
  // !: Fortæller TypeScript, at session får en værdi senere.
  @Input({required: true}) session!: Session;

// Modtager ID'er på aktiviteter med konflikter.
  @Input() conflictingActivityIds: number[] = [];

  // Bestemmer, om sessionens aktiviteter vises.
  isSessionOpen: boolean = false;

  // Åbner eller lukker sessionen.
  // !: Skifter mellem true og false.
  openOrCloseSession(): void {
    this.isSessionOpen = !this.isSessionOpen;
  }

  // Shares the activity detail page that its card opens.
  shareActivity(activity: {activityId: number}): void {
    void this.shareLink.copy(`/paper-talk/${activity.activityId}`);
  }

  // Routes keyboard activation of the activity card to the same detail page as a click.
  openActivity(activityId: number, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    void this.router.navigate(['/paper-talk', activityId]);
  }

  // Returnerer sessionens unikke aktivitetstyper.
  // get: Gør det muligt at tilgå resultatet som en property.
  get sessionTypes(): string[] {

    // Opretter et tomt array til aktivitetstyperne.
    const types: string[] = [];

    // Gennemgår alle aktiviteter i sessionen.
    for (const activity of this.session.activity) {

      // includes(): Undersøger, om typen allerede findes.
      // !: Sikrer, at typen kun tilføjes, hvis den ikke allerede findes.
      if (activity.type && !types.includes(activity.type)) {

        // push(): Tilføjer aktivitetens type til arrayet.
        types.push(activity.type);
      }
    }

    // Returnerer alle unikke aktivitetstyper.
    return types;
  }
}
