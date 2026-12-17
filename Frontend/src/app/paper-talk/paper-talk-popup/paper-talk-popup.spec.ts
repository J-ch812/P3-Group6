import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PaperTalkPopup } from './paper-talk-popup';

describe('PaperTalkPopup', () => {
  let component: PaperTalkPopup;
  let fixture: ComponentFixture<PaperTalkPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTalkPopup],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PaperTalkPopup);
    component = fixture.componentInstance;
    component.activity = {
      activityId: 1,
      activityDate: '2026-04-13T00:00:00',
      startTime: '2026-04-13T09:00:00',
      endTime: '2026-04-13T09:30:00',
      title: 'Paper Talk',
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
    fixture.nativeElement.querySelector('.add-activity-button').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.back-button')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('#add-activity-title')?.textContent.trim())
      .toBe('Add Activity?');
  });
});
