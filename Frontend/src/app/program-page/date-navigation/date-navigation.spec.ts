import {ComponentFixture, TestBed} from '@angular/core/testing';
import {DateNavigation} from './date-navigation';

describe('PersonalScheduleNavigation', () => {
  let component: DateNavigation;
  let fixture: ComponentFixture<DateNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DateNavigation],
    }).compileComponents();

    fixture = TestBed.createComponent(DateNavigation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
