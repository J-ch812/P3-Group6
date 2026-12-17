import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { Favorite } from '../Service/favorite';
import { Template } from '../Service/template';
import { PersonalSchedule } from '../Service/PersonalSchedule';
import { PublishedTemplate } from './published-template';

describe('PublishedTemplate', () => {
  let component: PublishedTemplate;
  let fixture: ComponentFixture<PublishedTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublishedTemplate],
      providers: [
        {provide: Location, useValue: {back: vi.fn()}},
        {provide: ActivatedRoute, useValue: {paramMap: of(convertToParamMap({id: '1'}))}},
        {provide: Favorite, useValue: {getFavorite: vi.fn(() => of([]))}},
        {provide: Template, useValue: {getTemplateById: vi.fn(() => of({templateId: 1}))}},
        {provide: PersonalSchedule, useValue: {getPersonalSchedule: vi.fn(() => of([]))}}
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PublishedTemplate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('returns to the previous page when Back is activated', () => {
    component.goBack();

    expect(TestBed.inject(Location).back).toHaveBeenCalledOnce();
  });
});
