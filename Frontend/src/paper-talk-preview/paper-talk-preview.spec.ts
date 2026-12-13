import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaperTalkPreview } from './paper-talk-preview';

describe('PaperTalkPreview', () => {
  let component: PaperTalkPreview;
  let fixture: ComponentFixture<PaperTalkPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTalkPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(PaperTalkPreview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
