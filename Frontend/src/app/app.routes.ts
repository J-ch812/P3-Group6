import {Routes} from '@angular/router';
import {ProgramPage} from './program-page/program-page';
import {Myschedule} from './myschedule/myschedule';
import {AllTemplates} from './all-templates/all-templates';
import {PaperTalk} from './paper-talk/paper-talk';
import {PublishedTemplate} from './published-template/published-template';
import {FavoritePage} from './favorite-page/favorite-page';
import {Addactivity} from './Addactivitypopup/addactivity';
import {Sidebar} from './Sidebarpage/sidebar';
import {CreateTemplate} from './create-template/create-template';
import {PaperTalkPopup} from './paper-talk-popup/paper-talk-popup';
import {PaperTalkPopupPage} from './paper-talk-popup-page/paper-talk-popup-page';


export const routes: Routes = [
  {path: '', component: Myschedule},
  {path: 'program', component: ProgramPage},
  {path: 'my-schedule', component: Myschedule},
  {path: 'all-templates', component: AllTemplates},
  {path: 'paper-talk/:id', component: PaperTalk},
  {path: 'published-template/:id', component: PublishedTemplate},
  {path: 'favorite', component: FavoritePage},
  {path: 'add-activity', component: Addactivity},
  {path: 'sidebar', component: Sidebar},
  {path: 'create-template', component: CreateTemplate},
  {path: 'paper-talk-popup/:id', component: PaperTalkPopup},
  {path: 'paper-talk-popup-page/:id', component: PaperTalkPopupPage}

];
