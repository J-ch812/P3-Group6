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
  importActivity(schedule:object,activity:object){
    return this.http.post<object>(
      "http://localhost:8080/api/v1/Importactivity",
      { schedule, activity }
    );
}
  importSchedule(schedule:object,programschedule:object){
    return this.http.post<object>(
      "http://localhost:8080/api/v1/Importactivity",
      { schedule, programschedule }
    );


}
  createTemplate (schedule:object,templateform:object){
    return this.http.post<object>(
      "http://localhost:8080/api/v1/Importactivity",
      { schedule, templateform }
    );


  }
  detroyTemplate(templateId:number){
  return this.http.delete<void> (
    "http://localhost:8080/api/v1/detroyTemplate${templateId}"
  );

}

 tagFilter(schedule:object,selectedTags:string[]){
    return this.http.post<object[]> (
      "http://localhost:8080/api/v1/tagFilter",
      { schedule,selectedTags }
    );

}

}
