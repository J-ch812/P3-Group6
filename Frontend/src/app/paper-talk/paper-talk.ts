// Importerer Angular-funktionalitet
import { Component } from '@angular/core';

import { PersonalSchedule } from '../Service/PersonalSchedule';
// Importerer servicen, der henter konferencedata fra backenden.
import { Conference } from '../Service/conference';
//bruger du de interfaces, som allerede er lavet i program-page.ts
import type { Activity, Session } from '../program-page/program-page';

@Component({
  imports: [],
  selector: 'app-paper-talk',
  styleUrl: './paper-talk.css',
  templateUrl: './paper-talk.html',
})
// implements: Klassen skal overholde OnInit-interfacet.
export class PaperTalk {

  // Dependency injection: Angular leverer automatisk Conference-servicen.
  // private: Servicen kan kun tilgås direkte inde fra denne klasse.
  //giver adgang til PersonalSchedule.ts
  constructor(private personalschedule: PersonalSchedule) {
  }

currentbg = "import.png"

  isToggled = false;

  activity = {
    activityId: 1,
    activityDate: "2026-04-13",
    startTime: "2026-04-13T11:15:00",
    endTime: "2026-04-13T11:27:00",
    title: "AI & Timing Matters",
    speaker: "Swati Mishra",
    url: "",
    conferenceName: "CHI 2026",
    tag: ["AI"]
  };

  toggleButton(activity: object) {

    console.log("Button clicked");
    console.log(activity);

    //tjekker om aktiviteten ikke allerede er markeret som importeret
    if (!this.isToggled) {

      //kalder for service, og sender request
      this.personalschedule.importActivity(activity).subscribe({

        //hvis import lykkes
        next: () => { //skifter billedet, når importen er sleected.
          this.currentbg = "import-selected.png"
          this.isToggled = true;
        },

        //hvis import ikke lykkes
        error: (error) => {
          //skifter billedet, når importen ikke er sleected.
          this.currentbg = "import.png"
        }

      });
    }
  }
}

