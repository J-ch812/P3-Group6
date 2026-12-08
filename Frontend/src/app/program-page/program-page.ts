import { Component } from '@angular/core';

// Imports the reusable component for displaying individual sessions.
import { SessionCard } from './session-card/session-card';

// Imports the component responsible for the conference header.
import { ProgramHeader } from './program-header/program-header';

// Imports the reusable component for searching conference content.
import { SearchBar } from './search-bar/search-bar';

// Imports the component for navigating between conference dates.
import { DateNavigation } from './date-navigation/date-navigation';


// Defines the structure of a session received from the backend.
// Ensures type safety and consistency between frontend and backend.
//En interface i TypeScript beskriver, hvilke properties et objekt forventes at have, og hvilke datatyper de har.
export interface Session {
  sessionId: number;
  sessionDate: string;
  startTime: string;
  endTime: string;
  title: string;
  description: string;
  speaker: string;
  conferenceName: string;
  numberTalk: number;
}



@Component({
  imports: [SessionCard, ProgramHeader, SearchBar, DateNavigation],
  selector: 'app-program-page',
  styleUrl: './program-page.css',
  templateUrl: './program-page.html',
})

export class ProgramPage {

  // Stores the conference days retrieved from the backend.
  // Initially empty until the conference data is loaded.
  conferenceDays: string[] = [];

  // Stores the available activity types.
  activityTypes: string[] = [];

  // Stores available tags, including user-created tags.
  tags: string[] = [];

  // Stores the sessions displayed in the conference program.
  sessions: Session[] = [];

  // Stores the current search query for filtering sessions.
  searchQuery: string = '';


  // Stores the selected conference date.
  // An empty string represents all conference dates (Index).
  selectedDate: string = '';

  // Updates the search query received from SearchBar.
  onSearchChange(query: string): void {
    this.searchQuery = query;

  }

    // Updates the selected date received from DateNavigation.
    // void: Indicates that the method does not return a value.
    onDateChange(date: string): void {
      this.selectedDate = date;
    }



  // Returns sessions that match both the search query and selected date.
// get: Allows the result to be accessed as a property.
  get filteredSessions(): Session[] {

    // const: Declares a variable that cannot be reassigned.
    // trim(): Removes whitespace from the beginning and end.
    // toLowerCase(): Converts text to lowercase.
    const query = this.searchQuery.trim().toLowerCase();

    // filter(): Returns a new array containing matching sessions.
    return this.sessions.filter(session => {

      // Checks whether the session matches the search query.
      // includes(): Checks whether a string contains the query.
      // ||: Logical OR, meaning at least one condition must be true.
      const matchesSearch =
        session.title.toLowerCase().includes(query) ||
        session.speaker.toLowerCase().includes(query) ||
        session.description.toLowerCase().includes(query);

      // Checks whether Index is selected or the session matches the date.
      // ===: Checks strict equality between two values.
      const matchesDate =
        this.selectedDate === '' ||
        session.sessionDate === this.selectedDate;

      // &&: Logical AND, meaning both conditions must be true.
      return matchesSearch && matchesDate;
    });
  }

}
