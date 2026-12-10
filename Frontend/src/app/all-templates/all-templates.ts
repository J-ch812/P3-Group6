import {Component, OnInit, signal} from '@angular/core';
import { Favorite } from '../Service/favorite';
import { RouterLink } from '@angular/router';
import { ProgramHeader} from '../program-page/program-header/program-header';
import {SearchBar} from '../program-page/search-bar/search-bar';
import { Template} from '../Service/template';

@Component({
  imports: [RouterLink, ProgramHeader, SearchBar],
  selector: 'app-all-templates',
  styleUrl: './all-templates.css',
  templateUrl: './all-templates.html',
})
export class AllTemplates implements OnInit{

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



  currentbg = "star.png"
  isToggled = false

  toggleButton(){
    if(!this.isToggled){
      this.currentbg = "star-selected.png"
    } else {
      this.currentbg = "star.png"
    }
    this.isToggled = !this.isToggled;
  }

  currentar = "arrow-down.png"
  showMore = false;

  toggleShowMore(){
    this.showMore = !this.showMore;

    if(this.showMore) {
      this.currentar = "arrow-up.png"
    } else {
      this.currentar = "arrow-down.png"
    }
  }

}
