import {TestBed} from '@angular/core/testing';
import {of} from 'rxjs';
import {Conference} from './conference';
import {Favorite} from './favorite';
import {OfflineDataPrefetch} from './offline-data-prefetch';
import {PersonalSchedule} from './PersonalSchedule';
import {Template} from './template';
import {vi} from 'vitest';

describe('OfflineDataPrefetch', () => {
  let service: OfflineDataPrefetch;
  let conference: {getActivityById: ReturnType<typeof vi.fn>};
  let favorite: {getFavorite: ReturnType<typeof vi.fn>};
  let personalSchedule: {getPersonalSchedule: ReturnType<typeof vi.fn>};
  let template: {getTemplateById: ReturnType<typeof vi.fn>};

  beforeEach(() => {
    conference = {getActivityById: vi.fn((activityId: number) => of({activityId}))};
    favorite = {getFavorite: vi.fn(() => of([{templateId: 8}, {templateId: 12}]))};
    personalSchedule = {getPersonalSchedule: vi.fn(() => of([{activityId: 21}, {activityId: 34}]))};
    template = {getTemplateById: vi.fn(() => of({}))};

    TestBed.configureTestingModule({
      providers: [
        OfflineDataPrefetch,
        {provide: Conference, useValue: conference},
        {provide: Favorite, useValue: favorite},
        {provide: PersonalSchedule, useValue: personalSchedule},
        {provide: Template, useValue: template}
      ]
    });
    service = TestBed.inject(OfflineDataPrefetch);
  });

  it('fetches the personal schedule, each scheduled activity, and each favorite template', () => {
    service.prefetch();

    expect(personalSchedule.getPersonalSchedule).toHaveBeenCalledOnce();
    expect(conference.getActivityById).toHaveBeenCalledTimes(2);
    expect(conference.getActivityById).toHaveBeenNthCalledWith(1, 21);
    expect(conference.getActivityById).toHaveBeenNthCalledWith(2, 34);
    expect(favorite.getFavorite).toHaveBeenCalledOnce();
    expect(template.getTemplateById).toHaveBeenCalledTimes(2);
    expect(template.getTemplateById).toHaveBeenNthCalledWith(1, 8);
    expect(template.getTemplateById).toHaveBeenNthCalledWith(2, 12);
  });
});
