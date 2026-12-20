import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {API_BASE_URL} from './api-config';

@Injectable({
  providedIn: "root"
})
export class Templateschedule {

  constructor(private http: HttpClient) {
  }

  importActivity(schedule: object, activity: object) {
    return this.http.post<object>(
      `${API_BASE_URL}/Importactivity`,
      {schedule, activity}
    );
  }

  importSchedule(schedule: object, programschedule: object) {
    return this.http.post<object>(
      `${API_BASE_URL}/Importactivity`,
      {schedule, programschedule}
    );
  }

  createTemplate(schedule: object, templateform: object) {
    return this.http.post<object>(
      `${API_BASE_URL}/Importactivity`,
      {schedule, templateform}
    );
  }

  detroyTemplate(templateId: number) {
    return this.http.delete<void>(
      `${API_BASE_URL}/detroyTemplate${templateId}`
    );
  }

  tagFilter(schedule: object, selectedTags: string[]) {
    return this.http.post<object[]>(
      `${API_BASE_URL}/tagFilter`,
      {schedule, selectedTags}
    );
  }
}
