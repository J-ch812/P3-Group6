// Input allows the component to receive data from its parent component.
import { Component, Input } from '@angular/core';

// Reuses the Session interface to ensure consistent session data.
import type { Session } from '../program-page';

@Component({
  imports: [],
  selector: 'app-session-card',
  styleUrl: './session-card.css',
  templateUrl: './session-card.html',
})

export class SessionCard {

  // Receives a session from the parent component,
  // allowing the same card to display different sessions.
  //@Input() betyder at, der Modtages data fra parent componenten.
  @Input({ required: true }) session!: Session;

}
