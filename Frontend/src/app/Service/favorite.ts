import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {API_BASE_URL} from './api-config';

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
      `${API_BASE_URL}/addFavorite`,
      {template}
    );
  }

  //fjerrner en favorite
  removeFavorite(templateId:number) {
    return this.http.post<object>(
      `${API_BASE_URL}/removeFavorite`,
      {templateId}
    );
  }

  //Henter gemte favorits
  getFavorite() {
    return this.http.get<FavoriteTemplateReference[]>(
      `${API_BASE_URL}/MyFavorites`,
    );
  }

  //Henter brugerens uploaded templates
  getUploadedTemplates() {
    return this.http.get<object[]>(
      `${API_BASE_URL}/UploadedTemplates`,
    );
  }
}
