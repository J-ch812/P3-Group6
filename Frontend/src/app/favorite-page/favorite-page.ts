//1. https://www.youtube.com/watch?v=Yznk5Mpvf5Q&t=9s
//2. https://www.youtube.com/watch?v=rBSLNg2oFec&t=316s

import {Component, OnInit, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {SearchBar} from '../program-page/search-bar/search-bar';
import { Favorite } from '../Service/favorite';


@Component({
  imports: [RouterLink, ProgramHeader, SearchBar],
  selector: 'app-favorite',
  styleUrl: './favorite-page.css',
  templateUrl: './favorite-page.html',
})

export class FavoritePage implements OnInit {

  favoriteList =  signal<any[]>([]);
  myTemplateList = signal<any[]>([]);

  constructor(private favorite: Favorite) { }

  ngOnInit() {
    this.getFavorite();
    this.getUploadedTemplates();
  }

  getFavorite() {
    this.favorite.getFavorite().subscribe((result: any) => {
      this.favoriteList.set(result);
      console.log(result);
    })
  }

  getUploadedTemplates() {
    this.favorite.getUploadedTemplates().subscribe((result: any) => {
      this.myTemplateList.set(result);
      console.log(result);
    })
  }
}
