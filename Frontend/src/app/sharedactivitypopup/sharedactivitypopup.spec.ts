import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sharedactivitypopup } from './sharedactivitypopup';

describe('Sharedactivitypopup', () => {
  let component: Sharedactivitypopup;
  let fixture: ComponentFixture<Sharedactivitypopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sharedactivitypopup],
    }).compileComponents();

    fixture = TestBed.createComponent(Sharedactivitypopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
