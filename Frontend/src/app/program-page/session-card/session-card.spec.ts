import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { PersonalSchedule } from '../../Service/PersonalSchedule';
import { ShareLink } from '../../Service/share-link';
import { SessionCard } from './session-card';
import { vi } from 'vitest';

@Component({ template: '' })
class ActivityPage {}

describe('SessionCard', () => {
  let component: SessionCard;
  let fixture: ComponentFixture<SessionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SessionCard],
      providers: [
        provideRouter([{ path: 'paper-talk/:id', component: ActivityPage }]),
        {
          provide: PersonalSchedule,
          useValue: {
            getPersonalSchedule: () => of([]),
            importActivity: () => of({}),
            removeActivity: () => of({})
          }
        },
        { provide: ShareLink, useValue: { copy: vi.fn() } }
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SessionCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('session', {
      sessionId: 1,
      sessionDate: '2026-12-16',
      startTime: '09:00:00',
      endTime: '10:00:00',
      title: 'Session title',
      room: 'Room 1',
      location: 'Room 1',
      speaker: 'Speaker',
      conferenceName: 'Conference',
      numberTalk: 1,
      activity: [{
        activityId: 42,
        activityDate: '2026-12-16',
        startTime: '2026-12-16T09:00:00',
        endTime: '2026-12-16T10:00:00',
        title: 'Activity title',
        abstractText: '',
        url: '',
        conferenceName: 'Conference',
        type: 'Talk',
        theme: []
      }]
    });
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens the session when its header is clicked', () => {
    fixture.nativeElement.querySelector('.session-header').click();

    expect(component.isSessionOpen).toBe(true);
  });

  it('links the activity card to its activity page', async () => {
    fixture.nativeElement.querySelector('.session-header').click();
    fixture.detectChanges();

    const activityCard = fixture.nativeElement.querySelector('.activity-card');
    activityCard.click();
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/paper-talk/42');
  });

  it('copies the activity detail URL from the activity card share button', () => {
    fixture.nativeElement.querySelector('.session-header').click();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('[aria-label="Share activity"]').click();

    expect(TestBed.inject(ShareLink).copy).toHaveBeenCalledWith('/paper-talk/42');
  });
});
