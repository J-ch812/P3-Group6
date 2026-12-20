import { SwUpdate } from '@angular/service-worker';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Conference } from './Service/conference';
import { Favorite } from './Service/favorite';
import { OfflineDataPrefetch } from './Service/offline-data-prefetch';
import { PersonalSchedule } from './Service/PersonalSchedule';
import { ShareLink } from './Service/share-link';
import { SharedSchedule } from './Service/SharedSchedule';
import { Template } from './Service/template';
import { vi } from 'vitest';

/** Common stand-ins for app-wide services used by component tests. */
export const commonTestProviders = [
  provideRouter([]),
  { provide: SwUpdate, useValue: { isEnabled: false, versionUpdates: of() } },
  { provide: OfflineDataPrefetch, useValue: { start: vi.fn() } },
  {
    provide: Conference,
    useValue: {
      getConference: vi.fn(() => of({
        startDateTime: '2026-04-13T09:00:00',
        endDateTime: '2026-04-17T17:00:00',
        programSchedule: {session: []},
      })),
      getActivities: vi.fn(() => of([])),
      getActivityById: vi.fn(() => of({})),
    },
  },
  {
    provide: PersonalSchedule,
    useValue: {
      getPersonalSchedule: vi.fn(() => of([])),
      importActivity: vi.fn(() => of({})),
      removeActivity: vi.fn(() => of({})),
      checkConflict: vi.fn(() => of(false)),
    },
  },
  {
    provide: Favorite,
    useValue: {
      getFavorite: vi.fn(() => of([])),
      getUploadedTemplates: vi.fn(() => of([])),
      addFavorite: vi.fn(() => of({})),
      removeFavorite: vi.fn(() => of({})),
    },
  },
  {
    provide: Template,
    useValue: {
      getAllTemplates: vi.fn(() => of([])),
      getTemplateById: vi.fn(() => of({})),
      createTemplates: vi.fn(() => of({})),
    },
  },
  { provide: SharedSchedule, useValue: {getSharedSchedule: vi.fn(() => of([[], {templateSchedule: {activity: []}}]))} },
  { provide: ShareLink, useValue: {copy: vi.fn()} },
];
