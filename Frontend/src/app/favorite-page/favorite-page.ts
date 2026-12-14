//1. https://www.youtube.com/watch?v=Yznk5Mpvf5Q&t=9s
//2. https://www.youtube.com/watch?v=rBSLNg2oFec&t=316s

import {Component, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {SearchBar} from '../program-page/search-bar/search-bar';
import {Favorite} from '../Service/favorite';
import {SchedulePreview} from '../all-templates/schedule-preview/schedule-preview';


@Component({
  imports: [RouterLink, ProgramHeader, SearchBar, SchedulePreview],
  selector: 'app-favorite',
  styleUrl: './favorite-page.css',
  templateUrl: './favorite-page.html',
})

export class FavoritePage implements OnInit {
  myTemplateList = signal<any[]>([]);
  favoriteList = signal<any[]>([]);

  //giver adgang til favorite-page.ts

  constructor(private favorite: Favorite) {
  }

  ngOnInit() {
    this.getFavorite();
    this.getUploadedTemplates();
  }

  getUploadedTemplates() {
    this.favorite.getUploadedTemplates().subscribe((result: any) => {
      this.myTemplateList.set(result);
    })
  }

  getFavorite() {
    this.favorite.getFavorite().subscribe((result: any) => {
      this.favoriteList.set(result);
    })
  }

  // den allerede er gemt i favorite
  isFavorite(templateId: number): boolean {
    return this.favoriteList().some(item => item.templateId === templateId);
  }

  toggleButton(template: any) {
    if (this.isFavorite(template.templateId)) {
      this.favorite.removeFavorite(template.templateId).subscribe((result: any) => {
        this.getFavorite();
      });
    } else {
      this.favorite.addFavorite(template).subscribe((result: any) => {
        this.getFavorite()
      });
    }
  }
}
