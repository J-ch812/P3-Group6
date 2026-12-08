import { Component } from '@angular/core';

// Defines the structure of a session received from the backend.
// Ensures type safety and consistency between frontend and backend.
//En interface i TypeScript beskriver, hvilke properties et objekt forventes at have, og hvilke datatyper de har.
interface Session {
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
  imports: [],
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

}
