import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaperTalk } from './paper-talk';

describe('PaperTalk', () => {
  let component: PaperTalk;
  let fixture: ComponentFixture<PaperTalk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTalk],
    }).compileComponents();

    fixture = TestBed.createComponent(PaperTalk);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
