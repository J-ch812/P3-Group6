import { Component, Input } from '@angular/core';
import type { Session } from '../program-page';
import { DatePipe } from '@angular/common';

// Importerer RouterLink, som bruges til navigation mellem sider.
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-session-card',
  styleUrl: './session-card.css',
  templateUrl: './session-card.html',
})

export class SessionCard {

  // @Input(): Modtager den filtrerede session fra ProgramPage.
  // required: true betyder, at en session skal modtages.
  // !: Fortæller TypeScript, at session får en værdi senere.
  @Input({ required: true }) session!: Session;

  // Modtager information om, hvorvidt konflikter skal vises.
  @Input() showConflicts: boolean = false;

// Modtager ID'er på aktiviteter med konflikter.
  @Input() conflictingActivityIds: number[] = [];

  // Bestemmer, om sessionens aktiviteter vises.
  isSessionOpen: boolean = false;

  // Åbner eller lukker sessionen.
  // !: Skifter mellem true og false.
  openOrCloseSession(): void {
    this.isSessionOpen = !this.isSessionOpen;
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
