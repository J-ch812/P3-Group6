import {Injectable} from '@angular/core';

import {HttpClient} from '@angular/common/http';
@Injectable({
  providedIn: "root"
})
export class Templateschedule{


constructor(private http:HttpClient) { }

checkConflict(schedule: object, activity: object) {
  return this.http.post<boolean>(
    "http://localhost:8080/api/v1/CheckConflict",
    { schedule, activity }
  );
}
}
