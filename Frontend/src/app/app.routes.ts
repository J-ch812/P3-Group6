import { Routes } from '@angular/router';
import { ProgramPage } from './program-page/program-page';
import { MySchedule } from './myschedule';
import { AllTemplates } from './all-templates/all-templates';
import {PaperTalk} from './paper-talk/paper-talk';

export const routes: Routes = [
  { path: '', component: MySchedule },
  { path: 'program', component: ProgramPage },
  { path: 'my-schedule', component: MySchedule },
  { path: 'all-templates', component: AllTemplates },
  { path: 'paper-talk', component: PaperTalk }

];
