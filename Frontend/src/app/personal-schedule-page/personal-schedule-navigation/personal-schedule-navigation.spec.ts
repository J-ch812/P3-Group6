import {ComponentFixture, TestBed} from '@angular/core/testing';
import {PersonalScheduleNavigation} from './personal-schedule-navigation';

describe('PersonalScheduleNavigation', () => {
  let component: PersonalScheduleNavigation;
  let fixture: ComponentFixture<PersonalScheduleNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalScheduleNavigation],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalScheduleNavigation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
