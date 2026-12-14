// Injectable: Allows Angular to inject this service into other classes.
import {Injectable} from '@angular/core';

// HttpClient: Handles HTTP communication with the backend.
import {HttpClient} from '@angular/common/http';

// Observable: Represents data received asynchronously.
import {Observable} from 'rxjs';

// Imports the Session interface to describe the received session data.
// import type: Imports a type without importing runtime code.
import type {Session, Activity} from '../program-page/program-page';

// Defines the expected structure of the conference data from the backend.
// interface: Describes the properties and their data types.
export interface ConferenceData {
  conferenceId: number;
  name: string;
  description: string;
  startDateTime: string;
  endDateTime: string;
  url: string;
  shortName: string;
  fullName: string;
  location: string;

  // Contains the conference program and its sessions.
  programSchedule: {
    session: Session[];
    activity: any [];
  };
}

// Makes the service available throughout the application.
@Injectable({
  providedIn: 'root'
})
export class Conference {

  // Dependency injection: Angular provides an HttpClient instance.
  // private: Makes http accessible only within this class.
  constructor(private http: HttpClient) {
  }

// Retrieves the conference data from the backend.
// Observable<ConferenceData>: Represents conference data received asynchronously.
  getConference(): Observable<ConferenceData> {

    // GET: Retrieves data without modifying it.
    // <ConferenceData>: Specifies the expected response structure.
    return this.http.get<ConferenceData>(
      'http://localhost:8080/api/v1/conference'
    );
  }

  //Henter kun 1 activty udfra dens id
  getActivityById(id: number) {
    return this.http.get<object>(
      "http://localhost:8080/api/v1/Activities/" + id,
    );
  }

  //Henter activties
  getActivities() {
    return this.http.get<object>(
      "http://localhost:8080/api/v1/Activities",
    );
  }
}
