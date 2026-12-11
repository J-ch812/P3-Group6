import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { Sidebar } from './app/Sidebarpage/sidebar';

bootstrapApplication(Sidebar, appConfig)
  .catch((err) => console.error(err));
