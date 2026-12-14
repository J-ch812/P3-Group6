import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ProgramFilter} from './program-filter';

describe('TemplateFilter', () => {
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
});
