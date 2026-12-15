// Component: Definerer en Angular-komponent.
// Input: Modtager data fra parent-komponenten.
// Output: Gør det muligt at sende events til parent-komponenten.
// EventEmitter: Sender events med tilhørende data.
import {Component, Input, Output, EventEmitter} from '@angular/core';

// DatePipe: Formaterer datoer uden at ændre deres oprindelige værdi.
import {DatePipe} from '@angular/common';

@Component({

  // Gør DatePipe tilgængelig i komponentens HTML.
  // Gør datoformatering, navigation og ikoner tilgængelige i HTML.
  imports: [DatePipe],

  selector: 'app-date-navigation',
  styleUrl: './date-navigation.css',
  templateUrl: './date-navigation.html',
})
export class DateNavigation {

  // Modtager konferencens datoer fra ProgramPage.
  // string[]: Definerer et array af tekststrenge.
  @Input() conferenceDays: string[] = [];

  // Modtager den valgte dato fra ProgramPage.
  // En tom tekststreng betyder, at Index er valgt.
  @Input() selectedDate: string = '';

  // @Output: Gør det muligt at sende den valgte dato til ProgramPage.
  // EventEmitter<string>: Sender datoen som en tekststreng.
  @Output() dateChange = new EventEmitter<string>();

  // Sender den valgte dato til ProgramPage, så sessions kan filtreres.
  // void: Angiver, at metoden ikke returnerer en værdi.
  selectDate(date: string): void {

    // emit(): Sender den valgte dato til parent-komponenten.
    this.dateChange.emit(date);

  }
}
