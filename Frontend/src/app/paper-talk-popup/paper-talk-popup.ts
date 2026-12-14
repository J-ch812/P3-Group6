import {Component} from '@angular/core';
import {PaperTalk} from '../paper-talk/paper-talk';
import {RouterLink} from '@angular/router';

@Component({
  imports: [PaperTalk, RouterLink],
  selector: 'app-paper-talk-popup',
  styleUrl: './paper-talk-popup.css',
  templateUrl: './paper-talk-popup.html',
})
export class PaperTalkPopup {
}
