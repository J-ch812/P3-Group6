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
});
