import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TemplateFilter} from './template-filter';

describe('TemplateFilter', () => {
  let component: TemplateFilter;
  let fixture: ComponentFixture<TemplateFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateFilter],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
