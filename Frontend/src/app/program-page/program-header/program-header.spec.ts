import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgramHeader } from './program-header';
import { commonTestProviders } from '../../test-providers';

describe('ProgramHeader', () => {
  let component: ProgramHeader;
  let fixture: ComponentFixture<ProgramHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramHeader],
      providers: commonTestProviders,
    }).compileComponents();

    fixture = TestBed.createComponent(ProgramHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Confirms pages can opt out of rendering the shared filter button.
  it('should hide the filter button when showFilter is false', async () => {
    fixture.componentRef.setInput('showFilter', false);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[title="Filter schedules"]')).toBeNull();
  });
});
