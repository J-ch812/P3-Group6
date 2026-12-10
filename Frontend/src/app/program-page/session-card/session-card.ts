
import { Component, Input } from '@angular/core';
import type { Session, Activity } from '../program-page';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-session-card',
  styleUrl: './session-card.css',
  templateUrl: './session-card.html',
})

export class SessionCard {

  // @Input(): Modtager data fra parent-komponenten.
  // required: true betyder, at en session skal modtages.
  // !: Fortæller TypeScript, at session får en værdi senere.
  @Input({ required: true }) session!: Session;

  // Modtager brugerens valgte temaer og typer fra ProgramPage.
  @Input() selectedThemes: string[] = [];
  @Input() selectedTypes: string[] = [];

  // get: Gør det muligt at tilgå resultatet som en property.
  // Returnerer de aktiviteter, der matcher de valgte filtre.
  get filteredActivities(): Activity[] {

    // Opretter et tomt array til de matchende aktiviteter.
    const result: Activity[] = [];

    // Gennemgår alle aktiviteter i sessionen.
    for (const activity of this.session.activity) {

      let matchesType = false;
      let matchesTheme = false;

      // ||: Mindst én af betingelserne skal være sand.
      // Matcher typen, hvis ingen typer er valgt,
      // eller hvis aktivitetens type findes blandt de valgte.
      if (this.selectedTypes.length === 0 ||
        this.selectedTypes.includes(activity.type)) {
        matchesType = true;
      }

      // Hvis ingen temaer er valgt, accepteres alle temaer.
      if (this.selectedThemes.length === 0) {
        matchesTheme = true;

      } else if (activity.theme) {

        // Gennemgår brugerens valgte temaer.
        for (const theme of this.selectedThemes) {

          // includes(): Undersøger, om aktiviteten indeholder temaet.
          if (activity.theme.includes(theme)) {
            matchesTheme = true;

            // break: Stopper den inderste løkke, når et tema matcher.
            break;
          }
        }
      }

      // &&: Både type og tema skal matche.
      if (matchesType && matchesTheme) {

        // push(): Tilføjer den matchende aktivitet til resultatet.
        result.push(activity);
      }
    }

    // Returnerer alle aktiviteter, der matcher filtreringen.
    return result;
  }
}
