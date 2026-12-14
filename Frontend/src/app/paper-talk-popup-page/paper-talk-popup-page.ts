import {Component} from '@angular/core';
import {PaperTalk} from "../paper-talk/paper-talk";
import {RouterLink} from '@angular/router';

@Component({
  imports: [
    PaperTalk, RouterLink
  ],
  selector: 'app-paper-talk-popup-page',
  styleUrl: './paper-talk-popup-page.css',
  templateUrl: './paper-talk-popup-page.html',
})
export class PaperTalkPopupPage {
}
