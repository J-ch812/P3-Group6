import { Component } from '@angular/core';
import { Favorite } from '../Service/favorite';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-all-templates',
  styleUrl: './all-templates.css',
  templateUrl: './all-templates.html',
})
export class AllTemplates {
  //giver adgang til favorite.ts
  constructor(private favorite: Favorite) { }

 currentbg = ["star.png", "star.png", "star.png", "star.png"]

  isToggled = [false, false, false, false];

  toggleButton(index: number){
    if(!this.isToggled[index]){
      this.currentbg[index] = "star-selected.png"
    } else {
      this.currentbg[index] = "star.png"
    }
    this.isToggled[index] = !this.isToggled[index];
  }
}
