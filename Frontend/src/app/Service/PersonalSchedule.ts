import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import type {Activity} from '../program-page/program-page';

@Injectable({
  providedIn: "root"
})
export class PersonalSchedule {

  constructor(private http: HttpClient) {
  }

  importActivity(activity: object) {
    return this.http.post<object>(
      "http://localhost:8080/api/v1/importPersonalActivity",
      activity
    );
  }

  // Returns the full activities in the user's schedule, not just their IDs.
  // The Activity type keeps fields such as title and time available for template comparisons.
  getPersonalSchedule(): Observable<Activity[]> {
    return this.http.get<Activity[]>(
      "http://localhost:8080/api/v1/MyPersonalSchedule"
    );
  }

  //fjerrner en acitivty
  removeActivity(activityId: number) {
    return this.http.post<object>(
      "http://localhost:8080/api/v1/removePersonalActivity",
      {activityId}
    );
  }

  checkConflict(activity: object) {
    return this.http.post<boolean>(
      "http://localhost:8080/api/v1/CheckConflict",
      activity
    );
  }

  //(hasConflict(activity: any, personalScheduleList): boolean {
  // for (const otherActivity of personalScheduleList) {
  // if (activity.activityId !== otherActivity.activityId && activity.activityDate === otherActivity.activityDate &&
  // activity.startTime < otherActivity.endTime && otherActivity.startTime < activity.endTime) {
  // return true;}}return false;}
}
