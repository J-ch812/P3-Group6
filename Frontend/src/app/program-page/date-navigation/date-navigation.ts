// Component: Defines an Angular component.
// Input: Receives data from the parent component.
// Output: Exposes events to the parent component.
// EventEmitter: Emits events with data.
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-date-navigation',
  styleUrl: './date-navigation.css',
  templateUrl: './date-navigation.html',
})
export class DateNavigation {

// Receives the conference dates from ProgramPage.
// string[]: Defines an array of strings.
  @Input() conferenceDays: string[] = [];

// Receives the currently selected date from ProgramPage.
// An empty string indicates that Index is selected.
  @Input() selectedDate: string = '';

// @Output: Allows the user's selected date to be sent back to ProgramPage.
// EventEmitter<string>: Emits the selected date as a string.
  @Output() dateChange = new EventEmitter<string>();

// Sends the selected date to ProgramPage for filtering sessions.
// void: Indicates that the method does not return a value.
  selectDate(date: string): void {

    // emit(): Sends the selected date to the parent component.
    this.dateChange.emit(date);
  }
}
