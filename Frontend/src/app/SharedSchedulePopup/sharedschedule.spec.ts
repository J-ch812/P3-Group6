import { ComponentFixture, TestBed } from '@angular/core/testing';
import{Sharedschedulepopup} from './sharedschedule';

describe('Sharedschedulepopup', () => {
  let component: Sharedschedulepopup;
  let fixture: ComponentFixture<Sharedschedulepopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sharedschedulepopup],
    }).compileComponents();

    fixture = TestBed.createComponent(Sharedschedulepopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
