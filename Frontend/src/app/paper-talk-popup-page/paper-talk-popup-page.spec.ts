import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaperTalkPopupPage } from './paper-talk-popup-page';

describe('PaperTalkPopupPage', () => {
  let component: PaperTalkPopupPage;
  let fixture: ComponentFixture<PaperTalkPopupPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTalkPopupPage],
    }).compileComponents();

    fixture = TestBed.createComponent(PaperTalkPopupPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
