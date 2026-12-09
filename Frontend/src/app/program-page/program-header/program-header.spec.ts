import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgramHeader } from './program-header';

describe('ProgramHeader', () => {
  let component: ProgramHeader;
  let fixture: ComponentFixture<ProgramHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgramHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
