import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import type {Activity} from '../models/activity';
import {API_BASE_URL} from './api-config';

@Injectable({
  providedIn: "root"
})
export class PersonalSchedule {

  constructor(private http: HttpClient) {
  }

  importActivity(activity: Activity) {
    return this.http.post<unknown>(
      `${API_BASE_URL}/importPersonalActivity`,
      activity
    );
  }

  // Returns the full activities in the user's schedule, not just their IDs.
  // The Activity type keeps fields such as title and time available for template comparisons.
  getPersonalSchedule(): Observable<Activity[]> {
    return this.http.get<Activity[]>(
      `${API_BASE_URL}/MyPersonalSchedule`
    );
  }

  /** Remove a scheduled activity by ID. */
  removeActivity(activityId: number) {
    return this.http.post<unknown>(
      `${API_BASE_URL}/removePersonalActivity`,
      {activityId}
    );
  }

  /** Ask the backend whether an activity overlaps the personal schedule. */
  checkConflict(activity: Activity) {
    return this.http.post<boolean>(
      `${API_BASE_URL}/CheckConflict`,
      activity
    );
  }
}
