import {Routes} from '@angular/router';
import {ProgramPage} from './program-page/program-page';
import {PersonalSchedulePage} from './personal-schedule-page/personal-schedule-page';
import {AllTemplates} from './all-templates/all-templates';
import {PaperTalk} from './paper-talk/paper-talk';
import {PublishedTemplate} from './published-template/published-template';
import {FavoritePage} from './favorite-page/favorite-page';
import {Addactivity} from './Addactivitypopup/addactivity';
import {RemoveActivityPopup} from './remove-activity-popup/remove-activity-popup';
import {Sidebar} from './Sidebarpage/sidebar';
import {CreateTemplate} from './create-template/create-template';
import {PaperTalkPopup} from './paper-talk/paper-talk-popup/paper-talk-popup';
import {PaperTalkPopupPage} from './paper-talk/paper-talk-popup-page/paper-talk-popup-page';


export const routes: Routes = [
  {path: '', component: ProgramPage, pathMatch: 'full'},
  {path: 'program', component: ProgramPage},
  {path: 'my-schedule', component: PersonalSchedulePage},
  {path: 'all-templates', component: AllTemplates},
  {path: 'paper-talk/:id', component: PaperTalk},
  {path: 'published-template/:id', component: PublishedTemplate},
  {path: 'favorite', component: FavoritePage},
  {path: 'add-activity', component: Addactivity},
  {path: 'remove-activity-popup', component: RemoveActivityPopup},
  {path: 'sidebar', component: Sidebar},
  {path: 'create-template', component: CreateTemplate},
  {path: 'paper-talk-popup/:id', component: PaperTalkPopup},
  {path: 'paper-talk-popup-page/:id', component: PaperTalkPopupPage}

];
