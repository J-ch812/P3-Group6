// Component: Definerer en Angular-komponent.
import {Component, EventEmitter, Output, Input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-program-header',
  styleUrl: './program-header.css',
  templateUrl: './program-header.html',
})

// Komponenten står for visningen af konferencens header.
export class ProgramHeader {

  // @Output(): Gør det muligt at sende data til parent-komponenten(program-page)
  // EventEmitter<string[]>: Sender et array af strings.
  @Output() filter = new EventEmitter<string[]>();
  // gør titlen dynamisk
  @Input() title: string = "Program";
  // Lets pages hide the filter control; it stays visible by default.
  @Input() showFilter: boolean = true;

}
