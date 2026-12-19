import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { SwUpdate } from '@angular/service-worker';
import { filter } from 'rxjs';
import { OfflineDataPrefetch } from '../Service/offline-data-prefetch';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  standalone: true,
  selector: 'app-root',
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  templatesExpanded = false;

  toggleTemplates() {
    this.templatesExpanded = !this.templatesExpanded;
  }

//This checks each event from updates.versionUpdates and lets only VERSION_READY events through.
// Other events—such as “update found” are ignored, so the app reloads only when the new version is ready.
  constructor(updates: SwUpdate, offlineDataPrefetch: OfflineDataPrefetch) {
    /* --In Depth explanation:
     * `updates` is Angular's service for communicating with the service worker.
     * `isEnabled` is true when the service worker is running.
     * In this app it is disabled during development, so `!` means "not enabled" and
     * `return` exits the constructor without setting up a listener.
     */

    // The service worker is turned off in development by app.config.ts.
    // If it is off, there cannot be any update events to handle.
    if (!updates.isEnabled) return;
    /* --In Depth explanation:
     * `versionUpdates` is a stream of messages about app versions.
     * `.pipe(...)` lets us process those messages before reacting to them.
     * `filter(...)` keeps only messages that match its condition:
        * - `event` is one message from Angular.
        * - `event.type` tells us what kind of message it is.
        * - `===` checks whether two values are exactly equal.
        * - `VERSION_READY` is Angular's predefined event name for "the new version
            *  has finished downloading and is ready".
     * `.subscribe(...)` starts listening for the filtered messages.
     * The `() =>` is a function that runs when one arrives.
     * `document.location.reload()` tells the browser to reload this page, so it starts using the new version.
     * A full reload also makes sure all files use the same version.
     * For example, "lazy-loaded code" means JavaScript files downloaded only when a user
        * visits a particular page; those files should match the rest of the app.
     */

    // Angular sends different events while checking and downloading an app update.
    updates.versionUpdates
      .pipe(filter((event) => event.type === 'VERSION_READY'))
      // A full reload starts the app again with the new version.
      // We reload the whole page so all files, including lazy-loaded code, match.
      .subscribe(() => document.location.reload());

    offlineDataPrefetch.start();
  }
}
