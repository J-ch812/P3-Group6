import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateTemplateSchedule } from './create-template-schedule';

describe('CreateTemplateSchedule', () => {
  let component: CreateTemplateSchedule;
  let fixture: ComponentFixture<CreateTemplateSchedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTemplateSchedule],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateTemplateSchedule);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
