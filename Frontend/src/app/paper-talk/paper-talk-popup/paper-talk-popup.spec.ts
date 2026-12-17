import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PaperTalkPopup } from './paper-talk-popup';

describe('PaperTalkPopup', () => {
  let component: PaperTalkPopup;
  let fixture: ComponentFixture<PaperTalkPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTalkPopup],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PaperTalkPopup);
    component = fixture.componentInstance;
    component.activity = {activityId: 1};
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('closes when the backdrop is clicked but stays open for clicks inside', () => {
    const closeSpy = vi.spyOn(component.close, 'emit');
    const overlay = fixture.nativeElement.querySelector('.popup-overlay');
    const content = fixture.nativeElement.querySelector('.popup-content');

    content.click();
    expect(closeSpy).not.toHaveBeenCalled();

    overlay.click();
    expect(closeSpy).toHaveBeenCalledOnce();
  });
});
