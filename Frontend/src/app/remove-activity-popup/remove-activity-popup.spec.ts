import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RemoveActivityPopup } from './remove-activity-popup';

describe('RemoveActivityPopup', () => {
  let component: RemoveActivityPopup;
  let fixture: ComponentFixture<RemoveActivityPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoveActivityPopup],
    }).compileComponents();

    fixture = TestBed.createComponent(RemoveActivityPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
