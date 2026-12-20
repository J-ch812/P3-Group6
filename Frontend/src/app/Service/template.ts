import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {API_BASE_URL} from './api-config';

@Injectable({
  providedIn: "root"
})
export class Template {

  constructor(private http: HttpClient) {
  }

  //Henter alle templates
  getAllTemplates() {
    return this.http.get<object>(
      `${API_BASE_URL}/AllTemplates`,
    );
  }

  //sende en template til backend
  createTemplates(template: object) {
    return this.http.post<object>(
      `${API_BASE_URL}/createTemplate`, template
    );
  }

  //Henter kun 1 template udfra dens id
  getTemplateById(id: number) {
    return this.http.get<object>(
      `${API_BASE_URL}/AllTemplates/${id}`,
    );
  }
}
