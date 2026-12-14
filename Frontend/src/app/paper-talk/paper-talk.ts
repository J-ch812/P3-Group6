// Importerer Angular-funktionalitet
import {Component, Input, OnInit, signal, TemplateRef} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {DatePipe} from '@angular/common';
import {PersonalSchedule} from '../Service/PersonalSchedule';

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
  activityList = signal<any[]>([]);


  // Dependency injection: Angular leverer automatisk Conference-servicen.
  // private: Servicen kan kun tilgås direkte inde fra denne klasse.
  //giver adgang til PersonalSchedulePage.ts
  constructor(private personalschedule: PersonalSchedule, private route: ActivatedRoute, private conference: Conference) {
  }

  ngOnInit() {

    //henter Activity id
    this.route.paramMap.subscribe(params => {
      let id = Number(params.get('id'));
      this.getActivity(id);
    })
  }

  //henter Activities fra backend go gemmer den i signal
  getActivity(id: number) {
    this.conference.getActivityById(id).subscribe((result: any) => {
      this.activityList.set([result]);
    })
  }

  currentbg = "import.png"
  isToggled = false;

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

