// Component: Definerer en Angular-komponent.
import {Component, EventEmitter, Output, Input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

@Component({
  imports: [RouterLink, MatIconModule],
  selector: 'app-program-header',
  styleUrl: './program-header.css',
  templateUrl: './program-header.html',
})

// Komponenten står for visningen af konferencens header.
export class ProgramHeader {

  // @Output(): Gør det muligt at sende data til parent-komponenten(program-page)
  // Pages toggle their own filter panel from the shared header button.
  @Output() filter = new EventEmitter<void>();
  // gør titlen dynamisk
  @Input() title: string = "Program";
  // Lets pages hide the filter control; it stays visible by default.
  @Input() showFilter: boolean = true;
  // Lets pages hide the Create Schedule button; it stays visible by default.
  @Input() showCreate: boolean = true;
}
