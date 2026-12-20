import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AllTemplates } from './all-templates';
import { commonTestProviders } from '../test-providers';

describe('AllTemplates', () => {
  let component: AllTemplates;
  let fixture: ComponentFixture<AllTemplates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllTemplates],
      providers: commonTestProviders,
    }).compileComponents();

    fixture = TestBed.createComponent(AllTemplates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
