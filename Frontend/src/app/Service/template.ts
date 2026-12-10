import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: "root"
})
export class Template {

  constructor(private http:HttpClient) { }

  //Henter alle templates
  getAllTemplates() {
    return this.http.get<object>(
      "http://localhost:8080/api/v1/AllTemplates",
    );
  }

}
