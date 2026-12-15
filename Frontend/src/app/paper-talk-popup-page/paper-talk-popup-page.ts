import {Component} from '@angular/core';
import {PaperTalk} from "../paper-talk/paper-talk";
import {Location} from '@angular/common';

@Component({
  imports: [
    PaperTalk
  ],
  selector: 'app-paper-talk-popup-page',
  styleUrl: './paper-talk-popup-page.css',
  templateUrl: './paper-talk-popup-page.html',
})
export class PaperTalkPopupPage {

  constructor(private location: Location) {
  }

  goBack(): void {
    this.location.back();
  }

}
