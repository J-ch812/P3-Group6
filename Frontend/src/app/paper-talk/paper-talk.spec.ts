import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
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
          getConference: vi.fn(() => of({programSchedule: {session: []}}))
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
});
