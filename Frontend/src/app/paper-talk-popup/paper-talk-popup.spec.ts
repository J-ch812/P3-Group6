import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaperTalkPopup } from './paper-talk-popup';

describe('PaperTalkPopup', () => {
  let component: PaperTalkPopup;
  let fixture: ComponentFixture<PaperTalkPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTalkPopup],
    }).compileComponents();

    fixture = TestBed.createComponent(PaperTalkPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
