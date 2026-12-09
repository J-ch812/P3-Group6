// Input allows the component to receive data from its parent component.
import { Component, Input } from '@angular/core';

// Imports the Session and Activity interfaces.
import type { Session, Activity } from '../program-page';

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

  // @Input(): Receives data from the parent component.
  // Stores the themes selected by the user.
  @Input() selectedThemes: string[] = [];

  // Returns only the activities that match the selected themes.
  // get: Allows the getter to be accessed like a property.
  get filteredActivities(): Activity[] {

    // Returns all activities if no themes are selected.
    if (this.selectedThemes.length === 0) {
      return this.session.activity;
    }

    // Creates an empty array for the matching activities.
    let matchingActivities: Activity[] = [];

    // Goes through each activity in the current session.
    for (let activity of this.session.activity) {

      // Skips activities that do not have a theme array.
      if (!activity.theme) {
        continue;
      }

      // Goes through each theme selected by the user.
      for (let theme of this.selectedThemes) {

        // includes(): Checks if the activity contains the selected theme.
        if (activity.theme.includes(theme)) {

          // push(): Adds the matching activity to the new array.
          matchingActivities.push(activity);

          // break: Stops the inner loop to prevent duplicate activities.
          break;
        }
      }
    }

    // Returns the array containing the matching activities.
    return matchingActivities;
  }
}
