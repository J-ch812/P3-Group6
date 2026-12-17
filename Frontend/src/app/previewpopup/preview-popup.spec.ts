import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreviewPopup } from './preview-popup';
describe('PreviewPopup', () => {
  let component: PreviewPopup;
  let fixture: ComponentFixture<PreviewPopup>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewPopup],
    }).compileComponents();
    fixture = TestBed.createComponent(PreviewPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('closes when the backdrop is clicked but stays open for clicks inside', () => {
    const closeSpy = vi.spyOn(component.close, 'emit');
    const overlay = fixture.nativeElement.querySelector('.popup-overlay');
    const content = fixture.nativeElement.querySelector('.preview-popup');

    content.click();
    expect(closeSpy).not.toHaveBeenCalled();

    overlay.click();
    expect(closeSpy).toHaveBeenCalledOnce();
  });
});
