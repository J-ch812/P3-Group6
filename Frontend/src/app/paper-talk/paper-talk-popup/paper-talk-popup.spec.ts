import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Conference } from '../../Service/conference';
import { PersonalSchedule } from '../../Service/PersonalSchedule';
import { PaperTalkPopup } from './paper-talk-popup';

describe('PaperTalkPopup', () => {
  let component: PaperTalkPopup;
  let fixture: ComponentFixture<PaperTalkPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTalkPopup],
      providers: [
        provideRouter([]),
        {
          provide: PersonalSchedule,
          useValue: {
            getPersonalSchedule: vi.fn(() => of([])),
            importActivity: vi.fn(() => of({})),
            removeActivity: vi.fn(() => of({}))
          }
        },
        {
          provide: Conference,
          useValue: {
            getConference: vi.fn(() => of({ programSchedule: { session: [] } })),
            getActivities: vi.fn(() => of([]))
          }
        }
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PaperTalkPopup);
    component = fixture.componentInstance;
    component.activity = {
      activityId: 1,
      activityDate: '2026-04-13T00:00:00',
      startTime: '2026-04-13T09:00:00',
      endTime: '2026-04-13T09:30:00',
      title: 'Paper Talk',
      theme: [],
      authors: [{name: 'Author', university: 'University', location: 'Location'}]
    };
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('closes when the backdrop is clicked but stays open for clicks inside', () => {
    const closeSpy = vi.spyOn(component.close, 'emit');
    const overlay = fixture.nativeElement.querySelector('.popup-overlay');
    const content = fixture.nativeElement.querySelector('.popup-content');

    content.click();
    expect(closeSpy).not.toHaveBeenCalled();

    overlay.click();
    expect(closeSpy).toHaveBeenCalledOnce();
  });

  it('shows authors as a plain line under details in the compact popup', () => {
    const headings = [...fixture.nativeElement.querySelectorAll('.section h3')]
      .map((heading: HTMLElement) => heading.textContent.trim());
    const detailsSection = fixture.nativeElement.querySelector('.section');
    const details = detailsSection.querySelector('.details');
    const authors = detailsSection.querySelector('.popup-authors');

    expect(headings).not.toContain('Session');
    expect(headings).not.toContain('Comments (0)');
    expect(details.compareDocumentPosition(authors) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(authors.textContent).toContain('Author');
    expect(detailsSection.querySelector('.author-rectangle')).toBeNull();
  });

  it('opens the shared activity confirmation from the Add activity button', () => {
    fixture.nativeElement.querySelector('.schedule-activity-button').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.back-button')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('#add-activity-title')?.textContent.trim())
      .toBe('Add Activity?');
  });

  it('shows Remove activity when the activity is already in my schedule', () => {
    component.activityIsImported.set(true);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.schedule-activity-button').textContent.trim())
      .toBe('Remove activity');
  });

  it('removes an imported activity after confirmation and updates the clock button', () => {
    component.activityIsImported.set(true);
    fixture.detectChanges();
    const closeSpy = vi.spyOn(component.close, 'emit');
    fixture.nativeElement.querySelector('.schedule-activity-button').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.remove-button')).not.toBeNull();
    fixture.nativeElement.querySelector('.remove-button').click();
    fixture.detectChanges();

    expect(component.activityIsImported()).toBe(false);
    expect(fixture.nativeElement.querySelector('.schedule-activity-button').textContent.trim())
      .toBe('Add activity');
    expect(fixture.nativeElement.querySelector('.details .time button img').getAttribute('src'))
      .toBe('import.png');
    expect(closeSpy).toHaveBeenCalledOnce();
  });

  it('updates the activity clock button immediately after a successful add', () => {
    component.selectedItem = {
      activityId: 1,
      title: 'Paper Talk',
      speaker: 'Author',
      day: 'Monday',
      startTime: '09:00',
      type: 'shared',
      raw: { activityId: 1 }
    };
    const changeDetectorRef = Reflect.get(component, 'changeDetectorRef') as ChangeDetectorRef;
    const markForCheck = vi.spyOn(changeDetectorRef, 'markForCheck');
    const closeSpy = vi.spyOn(component.close, 'emit');

    component.confirmAddActivity();
    fixture.detectChanges();

    expect(component.selectedItem).toBeNull();
    expect(component.activityIsImported()).toBe(true);
    expect(fixture.nativeElement.querySelector('.schedule-activity-button').textContent.trim())
      .toBe('Remove activity');
    expect(fixture.nativeElement.querySelector('.details .time button img').getAttribute('src'))
      .toBe('import-selected.png');
    expect(markForCheck).toHaveBeenCalledOnce();
    expect(closeSpy).toHaveBeenCalledOnce();
  });
});
