import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: "root"
})
export class Template {

  constructor(private http: HttpClient) {
  }

  //Henter alle templates
  getAllTemplates() {
    return this.http.get<object>(
      "http://localhost:8080/api/v1/AllTemplates",
    );
  }

  //sende en template til backend
  createTemplates(template: object) {
    return this.http.post<object>(
      "http://localhost:8080/api/v1/createTemplate", template
    );
  }

  //Henter kun 1 template udfra dens id
  getTemplateById(id: number) {
    return this.http.get<object>(
      "http://localhost:8080/api/v1/AllTemplates/" + id,
    );
  }

}
