import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateTemplate } from './create-template';
import { commonTestProviders } from '../test-providers';

describe('CreateTemplate', () => {
  let component: CreateTemplate;
  let fixture: ComponentFixture<CreateTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTemplate],
      providers: commonTestProviders,
    }).compileComponents();

    fixture = TestBed.createComponent(CreateTemplate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
