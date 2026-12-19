import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideServiceWorker } from '@angular/service-worker';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerImmediately'
    })
  ]
};

// @NgModule({
//   declarations: [
//     AppComponent
//   ],
//   imports: [
//     BrowserModule,
//     AppRoutingModule,
//     ServiceWorkerModule.register('ngsw-worker.js', {
//       enabled: !isDevMode(),
//       //Register the ServiceWorker as soon as the application is stable
//       // or after 30 seconds (whichever comes first).
//       registrationStrategy: 'registerWhenStable:30000'
//     })
//   ],
//   providers: [],
//   bootstrap: [AppComponent]
// })
