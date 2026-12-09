import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: "root"
})
export class Favorite {

  constructor(private http:HttpClient) { }

  addFavorite(template:object) {
    return this.http.post<object>(
      "http://localhost:8080/api/v1/addFavorite",
      {template}
    );
  }

  removeFavorite(templateId:object) {
    return this.http.post<object>(
      "http://localhost:8080/api/v1/removeFavorite",
      {templateId}
    );
  }



}
