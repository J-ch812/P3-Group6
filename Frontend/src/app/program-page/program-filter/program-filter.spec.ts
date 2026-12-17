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

  it('closes only the selection menu when clicking outside it', () => {
    fixture.detectChanges();
    fixture.nativeElement.querySelector('[data-filter-toggle="theme"]').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-filter-menu="theme"]')).not.toBeNull();
    fixture.nativeElement.querySelector('[data-filter-menu="theme"] button').click();
    expect(fixture.nativeElement.querySelector('[data-filter-menu="theme"]')).not.toBeNull();

    document.body.click();
    fixture.detectChanges();

    expect(component.isOpen).toBe(true);
    expect(fixture.nativeElement.querySelector('.program-filter')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('[data-filter-menu="theme"]')).toBeNull();
  });
});
