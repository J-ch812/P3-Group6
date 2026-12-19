import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

export interface FavoriteTemplateReference {
  // Favorites store only template IDs; full template data is fetched separately.
  templateId: number;
}

@Injectable({
  providedIn: "root"
})
export class Favorite {

  constructor(private http:HttpClient) { }

  //Gemmer en favorite
  addFavorite(template:object) {
    return this.http.post<object>(
      "http://localhost:8080/api/v1/addFavorite",
      {template}
    );
  }

  //fjerrner en favorite
  removeFavorite(templateId:number) {
    return this.http.post<object>(
      "http://localhost:8080/api/v1/removeFavorite",
      {templateId}
    );
  }

  //Henter gemte favorits
  getFavorite() {
    return this.http.get<FavoriteTemplateReference[]>(
      "http://localhost:8080/api/v1/MyFavorites",
    );
  }

  //Henter brugerens uploaded templates
  getUploadedTemplates() {
    return this.http.get<object[]>(
      "http://localhost:8080/api/v1/UploadedTemplates",
    );
  }
}
