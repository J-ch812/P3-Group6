import { Routes } from '@angular/router';
import { ProgramPage } from './program-page/program-page';
import { MySchedule } from './myschedule/myschedule';
import { AllTemplates } from './all-templates/all-templates';
import {PaperTalk} from './paper-talk/paper-talk';
import {PublishedTemplate} from './published-template/published-template';
import {FavoritePage} from './favorite-page/favorite-page';
import {AddActivity} from './Addactivitypopup/addactivity';
import {Sidebar} from './Sidebarpage/sidebar';
import {CreateTemplate} from './create-template/create-template';

export const routes: Routes = [
  { path: '', component: MySchedule },
  { path: 'program', component: ProgramPage },
  { path: 'my-schedule', component: MySchedule },
  { path: 'all-templates', component: AllTemplates },
  { path: 'paper-talk', component: PaperTalk },
  { path: 'published-template', component: PublishedTemplate },
  { path: 'favorite', component: FavoritePage },
  {path:'add-activity', component: AddActivity},
  {path:'sidebar',component:Sidebar},
  {path: 'create-template',component: CreateTemplate}
];
