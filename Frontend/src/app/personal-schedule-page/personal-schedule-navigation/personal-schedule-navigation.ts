// Component: Definerer en Angular-komponent.
// Input: Modtager data fra parent-komponenten.
// Output: Gør det muligt at sende events til parent-komponenten.
// EventEmitter: Sender events med tilhørende data.
import {Component, Output, EventEmitter} from '@angular/core';

// RouterLink: Gør det muligt at navigere mellem systemets sider.
import {RouterLink} from '@angular/router';

// MatIconModule: Gør det muligt at anvende Material-ikoner i HTML.
import {MatIconModule} from '@angular/material/icon';
import {ShareLink} from '../../Service/share-link';

@Component({

  // Gør DatePipe tilgængelig i komponentens HTML.
  imports: [RouterLink, MatIconModule],

  selector: 'app-personal-schedule-navigation',
  styleUrl: './personal-schedule-navigation.css',
  templateUrl: './personal-schedule-navigation.html',
})
export class PersonalScheduleNavigation {
  constructor(private shareLink: ShareLink) {}

  // Shares the user's personal schedule page.
  shareSchedule(): void {
    void this.shareLink.copy('/my-schedule');
  }

  // Bestemmer, om konflikter skal vises.
  // false: Konflikter vises ikke som standard.
  showConflicts: boolean = true;

  // @Output(): Sender knappens tilstand til ProgramPage.
  // EventEmitter<boolean>: Sender enten true eller false.
  @Output() conflictsChange = new EventEmitter<boolean>();

  // Slår visningen af konflikter til eller fra.
  toggleConflicts(): void {

    // !: Skifter værdien mellem true og false.
    this.showConflicts = !this.showConflicts;

    // emit(): Sender den nye værdi til ProgramPage.
    this.conflictsChange.emit(this.showConflicts);
  }


}
