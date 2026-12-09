import { Component } from '@angular/core';

// Imports the reusable component for displaying individual sessions.
import { SessionCard } from './session-card/session-card';

// Imports the component responsible for the conference header.
import { ProgramHeader } from './program-header/program-header';

// Imports the reusable component for searching conference content.
import { SearchBar } from './search-bar/search-bar';

// Imports the component for navigating between conference dates.
import { DateNavigation } from './date-navigation/date-navigation';

// Imports the component responsible for type and theme selection.
import { ProgramFilter } from './program-filter/program-filter';

// Defines the structure of an activity received from the backend.
// export: Allows other components to import this interface.
// interface: Defines the expected structure and types of an object.
export interface Activity {
  activityId: number;
  activityDate: string;
  startTime: string;
  endTime: string;
  title: string;
  speaker: string;
  url: string;
  conferenceName: string;

  // string[]: Stores multiple themes associated with an activity.
  theme: string[];
}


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

  // Stores the activities belonging to this session.
  // Activity[]: An array containing objects of type Activity.
  activity: Activity[];
}



@Component({
  imports: [SessionCard, ProgramHeader, SearchBar, DateNavigation, ProgramFilter],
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
  themes: string[] = [];

  // Stores the activity types selected by the user.
  selectedTypes: string[] = [];

  // Stores the themes selected by the user.
  selectedThemes: string[] = [];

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

  // Receives the selected activity types from ProgramFilter.
  // Updates the selected types in ProgramPage.
  onTypesChange(types: string[]): void {
    this.selectedTypes = types;
  }

  // Receives the selected themes from ProgramFilter.
  // Updates the selected themes in ProgramPage.
  onThemesChange(themes: string[]): void {
    this.selectedThemes = themes;
  }

  // Collects all available themes from the conference activities.
  getAvailableThemes(): void {

    // Clears the array to prevent old themes from remaining.
    this.themes = [];

    // for...of: Goes through each session in the array.
    for (let session of this.sessions) {

      // Goes through each activity belonging to the session.
      for (let activity of session.activity) {

        // Goes through each theme belonging to the activity.
        for (let theme of activity.theme) {

          // !includes(): Checks if the theme is not already in the array.
          if (!this.themes.includes(theme)) {

            // Adds the theme without creating duplicates.
            this.themes.push(theme);
          }
        }
      }
    }
  }

  //Her undersøger vi, om sessionen matcher de valgte temaer.
  // Checks whether a session contains an activity
  // that matches at least one selected theme.
  // boolean: The method returns either true or false.
  matchesSelectedThemes(session: Session): boolean {

    // Returns true if no themes are selected.
    // This allows all sessions to pass the theme filter.
    if (this.selectedThemes.length === 0) {
      return true;
    }

    // Goes through each activity in the session.
    for (let activity of session.activity) {

      // Goes through each theme selected by the user.
      for (let theme of this.selectedThemes) {

        // Checks whether the activity contains the selected theme.
        if (activity.theme.includes(theme)) {
          return true;
        }
      }
    }

    // Returns false if no matching theme was found.
    return false;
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

      // Checks whether the session matches the selected themes.
      const matchesTheme = this.matchesSelectedThemes(session);

      // &&: All three conditions must be true for the session to be displayed.
      return matchesSearch && matchesDate && matchesTheme;
    });
  }

}
