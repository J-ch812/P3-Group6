import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Conference } from '../Service/conference';
import { PersonalSchedule } from '../Service/PersonalSchedule';
import { SharedSchedule } from '../Service/SharedSchedule';
import{Sharedschedulepopup} from './sharedschedule';
import { commonTestProviders } from '../test-providers';

describe('Sharedschedulepopup', () => {
  let component: Sharedschedulepopup;
  let fixture: ComponentFixture<Sharedschedulepopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sharedschedulepopup],
      providers: [
        ...commonTestProviders,
        provideRouter([]),
        {
          provide: SharedSchedule,
          useValue: {getSharedSchedule: vi.fn(() => of([[], {templateSchedule: {activity: []}}]))}
        },
        {
          provide: PersonalSchedule,
          useValue: {
            getPersonalSchedule: vi.fn(() => of([])),
            importActivity: vi.fn(() => of({})),
            removeActivity: vi.fn(() => of({}))
          }
        },
        {
          provide: Conference,
          useValue: {
            getConference: vi.fn(() => of({programSchedule: {session: []}})),
            getActivities: vi.fn(() => of([]))
          }
        }
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Sharedschedulepopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens activity details for an activity already in my schedule', () => {
    const activity = {
      activityId: 1,
      title: 'Preview activity',
      activityDate: '2026-04-13T00:00:00',
      startTime: '2026-04-13T09:00:00',
      endTime: '2026-04-13T09:30:00',
      theme: [],
      authors: []
    };

    component.personalScheduleList.set([activity]);
    component.items = [{
      activityId: activity.activityId,
      title: activity.title,
      speaker: '',
      day: 'Monday',
      startTime: '09:00',
      type: 'mine',
      raw: activity
    }];
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.activity').click();
    fixture.detectChanges();

    expect(component.selectedActivity).toBe(activity);
    expect(fixture.nativeElement.querySelector('app-paper-talk-popup')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.popup-overlay')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('app-paper-talk h2')?.textContent.trim())
      .toBe('Preview activity');
  });
});
