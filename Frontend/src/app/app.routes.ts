import { Routes } from '@angular/router';
import { ProgramPage } from './program-page/program-page';
import { MySchedule } from './myschedule';


export const routes: Routes = [
  { path: '', component: MySchedule },
  { path: 'program', component: ProgramPage },
  { path: 'my-schedule', component: MySchedule }
];
