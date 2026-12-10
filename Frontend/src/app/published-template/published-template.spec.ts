import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PublishedTemplate } from './published-template';

describe('PublishedTemplate', () => {
  let component: PublishedTemplate;
  let fixture: ComponentFixture<PublishedTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublishedTemplate],
    }).compileComponents();

    fixture = TestBed.createComponent(PublishedTemplate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
