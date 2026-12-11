import {Component, OnInit, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Template} from '../Service/template';
import {Favorite} from '../Service/favorite';


@Component({
  imports: [RouterLink],
  selector: 'app-published-template',
  styleUrl: './published-template.css',
  templateUrl: './published-template.html',
})
export class PublishedTemplate implements OnInit {
  templateList =  signal<any[]>([]);
  favoriteList =  signal<any[]>([]);

//giver adgang til favorite-page.ts
  constructor(private favorite: Favorite, private template: Template) { }

  ngOnInit() {
    this.getTemplate();
    this.getFavorite();
  }

  getTemplate() {
    this.template.getAllTemplates().subscribe((result: any) => {
      this.templateList.set(result);
      console.log(result);
    })
  }

  getFavorite() {
    this.favorite.getFavorite().subscribe((result: any) => {
      this.favoriteList.set(result);
      console.log(result);
    })
  }

  isFavorite(templateId: number): boolean{
    return this.favoriteList().some(item => item.templateId === templateId);
  }

  toggleButton(template: any){
    console.log("Template clicked:", template);
    if(this.isFavorite(template.templateId)){
      this.favorite.removeFavorite(template.templateId).subscribe((result: any) => {this.getFavorite();});
    } else {
      this.favorite.addFavorite(template).subscribe((result: any) => {this.getFavorite()});
    }
  }
}
