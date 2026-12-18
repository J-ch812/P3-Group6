import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { SimpleChange } from '@angular/core';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { PersonalSchedule } from '../Service/PersonalSchedule';
import { Conference } from '../Service/conference';
import { PaperTalk } from './paper-talk';

describe('PaperTalk', () => {
  let component: PaperTalk;
  let fixture: ComponentFixture<PaperTalk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTalk],
      providers: [
        provideRouter([]),
        {provide: Location, useValue: {back: vi.fn()}},
        {provide: PersonalSchedule, useValue: {getPersonalSchedule: vi.fn(() => of([]))}},
        {provide: Conference, useValue: {
          getActivityById: vi.fn(() => of({activityId: 1})),
          getConference: vi.fn(() => of({programSchedule: {session: []}})),
          getActivities: vi.fn(() => of([]))
        }}
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PaperTalk);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('returns to the previous page when Back is activated', () => {
    component.goBack();

    expect(TestBed.inject(Location).back).toHaveBeenCalledOnce();
  });

  it('loads activities that share at least one theme', () => {
    const conference = TestBed.inject(Conference) as any;
    conference.getActivities.mockReturnValue(of([
      {activityId: 1, theme: ['AI']},
      {activityId: 2, theme: ['AI', 'Cloud']},
      {activityId: 3, theme: ['Cloud']}
    ]));

    component.getSimilarActivity({activityId: 1, theme: ['AI']});

    expect(component.similarActivityList().map(activity => activity.activityId)).toEqual([2]);
  });

  it('limits similar activities to ten', () => {
    const conference = TestBed.inject(Conference) as any;
    conference.getActivities.mockReturnValue(of(
      Array.from({length: 12}, (_, index) => ({activityId: index + 1, theme: ['AI']}))
    ));

    component.getSimilarActivity({activityId: 1, theme: ['AI']});

    expect(component.similarActivityList()).toHaveLength(10);
    expect(component.similarActivityList()[0].activityId).toBe(2);
  });

  it('refreshes the details and similar activities when the popup activity changes', () => {
    const conference = TestBed.inject(Conference) as any;
    conference.getActivities.mockReturnValue(of([
      {activityId: 2, theme: ['Cloud']}
    ]));

    component.ngOnChanges({
      activity: new SimpleChange(undefined, {activityId: 2, theme: ['Cloud']}, false)
    });

    expect(component.activityList()[0].activityId).toBe(2);
    expect(component.similarActivityList().length).toBe(0);
  });
});
