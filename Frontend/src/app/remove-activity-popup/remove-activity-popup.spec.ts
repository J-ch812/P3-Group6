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

  it('closes when the backdrop is clicked but stays open for clicks inside', () => {
    const closeSpy = vi.spyOn(component.close, 'emit');
    const backdrop = fixture.nativeElement.querySelector('.popup-background');
    const content = fixture.nativeElement.querySelector('.popup');

    content.click();
    expect(closeSpy).not.toHaveBeenCalled();

    backdrop.click();
    expect(closeSpy).toHaveBeenCalledOnce();
  });
});
