import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SchedulePreview } from './schedule-preview';

describe('SchedulePreview', () => {
  let component: SchedulePreview;
  let fixture: ComponentFixture<SchedulePreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchedulePreview],
    }).compileComponents();

    fixture = TestBed.createComponent(SchedulePreview);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('item', {templateSchedule: {activity: []}});
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
