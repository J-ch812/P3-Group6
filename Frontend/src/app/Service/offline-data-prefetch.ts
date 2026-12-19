import {Injectable} from '@angular/core';
import {EMPTY, catchError, from, mergeMap, of, switchMap, toArray} from 'rxjs';
import {Conference} from './conference';
import {Favorite} from './favorite';
import {PersonalSchedule} from './PersonalSchedule';
import {Template} from './template';

@Injectable({
  providedIn: 'root'
})
export class OfflineDataPrefetch {
  constructor(
    private conference: Conference,
    private favorite: Favorite,
    private personalSchedule: PersonalSchedule,
    private template: Template
  ) {
  }

  // Wait until this page is controlled by the service worker before loading data.
  // The worker can only save these API responses for offline use after it controls the page.
  start(): void {
    // Service workers are only available in a browser, and may be unsupported.
    if (typeof navigator === 'undefined' || typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    // If the app starts offline, try again when the device reconnects.
    window.addEventListener('online', this.prefetchWhenReady);

    // The worker may already control this page. Otherwise, wait until it does.
    if (navigator.serviceWorker.controller) {
      this.prefetchWhenReady();
    } else {
      navigator.serviceWorker.addEventListener('controllerchange', this.prefetchWhenReady, {once: true});
    }
  }

  // Request the data the user most needs offline. The service worker caches
  // successful GET responses according to the data groups in ngsw-config.json.
  prefetch(): void {
    // First load the saved schedule. Then request each activity's detail too,
    // because opening an activity page uses a separate /Activities/{id} request.
    this.personalSchedule.getPersonalSchedule().pipe(
      // Avoid requesting the same activity more than once if it appears repeatedly.
      switchMap((activities) => from([...new Set(activities.map(({activityId}) => activityId))]).pipe(
        // Limit parallel requests so a large schedule does not start them all at once.
        mergeMap((activityId) => this.conference.getActivityById(activityId).pipe(
          // One failed activity should not prevent the remaining activities from caching.
          catchError((error) => {
            console.error(`Unable to cache scheduled activity ${activityId} for offline use.`, error);
            return EMPTY;
          })
        ), 4),
        toArray()
      )),
      catchError((error) => {
        console.error('Unable to cache the personal schedule for offline use.', error);
        return of([]);
      })
    ).subscribe();

    // Load the user's favorites, then cache the detail response for each one.
    this.favorite.getFavorite().pipe(
      switchMap((favorites) => from(favorites).pipe(
        mergeMap(({templateId}) => this.template.getTemplateById(templateId).pipe(
          // Continue with other favorites if one detail request fails.
          catchError((error) => {
            console.error(`Unable to cache favorite template ${templateId} for offline use.`, error);
            return EMPTY;
          })
        ), 4),
        toArray()
      )),
      catchError((error) => {
        console.error('Unable to cache favorites for offline use.', error);
        return of([]);
      })
    ).subscribe();
  }

  // Do nothing until both the network and the service worker are ready.
  private readonly prefetchWhenReady = (): void => {
    if (!navigator.onLine || !navigator.serviceWorker.controller) {
      return;
    }

    // Prefetch once when ready; the normal page requests can refresh the cache later.
    window.removeEventListener('online', this.prefetchWhenReady);
    this.prefetch();
  };
}
