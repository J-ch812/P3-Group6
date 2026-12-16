import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ProgramFilter} from './program-filter';

describe('ProgramFilter', () => {
  let component: ProgramFilter;
  let fixture: ComponentFixture<ProgramFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramFilter],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgramFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('can show only the theme filter for template pages', () => {
    fixture.componentRef.setInput('showActivityTypes', false);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('label').length).toBe(1);
    expect(fixture.nativeElement.querySelector('label')?.textContent?.trim())
      .toBe('Filter by Theme(s)');
  });
});
