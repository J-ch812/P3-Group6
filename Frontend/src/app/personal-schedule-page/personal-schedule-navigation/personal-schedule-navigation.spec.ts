import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {PersonalScheduleNavigation} from './personal-schedule-navigation';
import {ShareLink} from '../../Service/share-link';

describe('PersonalScheduleNavigation', () => {
  let component: PersonalScheduleNavigation;
  let fixture: ComponentFixture<PersonalScheduleNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalScheduleNavigation],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalScheduleNavigation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should select the calendar button by default', () => {
    const calendarButton = fixture.nativeElement.querySelector('[aria-pressed="true"]');

    expect(component.calendarSelected).toBe(true);
    expect(calendarButton.textContent).toContain('Calender');
  });

  it('should share a link that opens the schedule preview popup', () => {
    const shareLink = TestBed.inject(ShareLink);
    const activities = [{activityId: 7, title: 'Keynote'}];
    const copySpy = vi.spyOn(shareLink, 'copy').mockResolvedValue();

    component.scheduleActivities = activities;
    component.scheduleLoaded = true;
    component.shareSchedule();

    expect(copySpy).toHaveBeenCalledOnce();
    const sharedUrl = copySpy.mock.calls[0][0];
    expect(sharedUrl.startsWith('/my-schedule#schedule=')).toBe(true);
    const schedule = decodeURIComponent(sharedUrl.split('#schedule=')[1]);
    expect(JSON.parse(schedule)).toEqual(activities);
  });
});
