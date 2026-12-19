import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Conference } from '../Service/conference';
import { Addactivity } from './addactivity';

describe('Addactivity', () => {
  let component: Addactivity;
  let fixture: ComponentFixture<Addactivity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addactivity],
      providers: [{
        provide: Conference,
        useValue: {
          getConference: () => of({
            startDateTime: '2026-04-13T09:00:00',
            programSchedule: {
              session: [
                {sessionId: 20, activity: [{activityId: 101, activityDate: '2026-04-13', startTime: '2026-04-13T09:10:00', title: 'First'}]},
                {sessionId: 21, activity: [{activityId: 202, activityDate: '2026-04-13', startTime: '2026-04-13T09:20:00', title: 'Second'}]}
              ]
            }
          })
        }
      }]
    }).compileComponents();

    fixture = TestBed.createComponent(Addactivity);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('loads activities from every session using each activity ID', () => {
    expect(component.activities.map(activity => activity.activityId)).toEqual([101, 202]);
  });
});
