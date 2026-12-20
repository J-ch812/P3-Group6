import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavoritePage } from './favorite-page';
import { commonTestProviders } from '../test-providers';

describe('FavoritePage', () => {
  let component: FavoritePage;
  let fixture: ComponentFixture<FavoritePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoritePage],
      providers: commonTestProviders,
    }).compileComponents();

    fixture = TestBed.createComponent(FavoritePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
