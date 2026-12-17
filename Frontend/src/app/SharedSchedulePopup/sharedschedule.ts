import {Component, EventEmitter, HostListener, Input, OnInit, Output, signal} from '@angular/core';
import {Sharedactivitypopup} from '../sharedactivitypopup/sharedactivitypopup';
import {rowIndexFor, SLOT_ROWS} from '../Service/schedule-slots';
import {SharedSchedule} from '../Service/SharedSchedule';
import {PersonalSchedule} from '../Service/PersonalSchedule';

export type ScheduleItemType = 'mine' | 'shared' | 'conflict';

export interface SharedScheduleItem {
  activityId: number;
  title: string;
  speaker: string;
  day: string;
  startTime: string;
  endTime?: string;
  type: ScheduleItemType;
  raw?: any;
}

@Component({
  selector: 'app-sharedschedulepopup',
  standalone: true,
  imports: [Sharedactivitypopup],
  templateUrl: './sharedschedule.html',
  styleUrl: './sharedschedule.css'
})
export class Sharedschedulepopup implements OnInit {
  @Input() title = '';
  @Input() sharedBy = '';
  // Keep the displayed items signal-backed so async schedule loading refreshes the popup immediately.
  private scheduleItems = signal<SharedScheduleItem[]>([]);
  // When set, these shared activities use the same comparison and preview flow as template activities.
  @Input() sharedActivities: any[] | null = null;

  @Input()
  set items(items: SharedScheduleItem[]) {
    this.scheduleItems.set(items ?? []);
  }

  get items(): SharedScheduleItem[] {
    return this.scheduleItems();
  }

  @Input() templateId!: number;

  @Output() close = new EventEmitter<void>();
  @Output() addActivity = new EventEmitter<SharedScheduleItem>();

  constructor(private sharedSchedule: SharedSchedule, private personalSchedule: PersonalSchedule
  ) {
  }

  // Gemmer aktiviteterne fra mit personlige og template skema
  personalScheduleList = signal<any[]>([]);
  templateScheduleList = signal<any[]>([]);
  loadError = signal('');

  ngOnInit() {
    if (this.sharedActivities !== null) {
      // Compare the sender's linked schedule with the recipient's schedule using the template preview logic.
      this.getSharedActivitiesPreview();
      return;
    }

    this.getSharedSchedule(this.templateId);
  }

  // Konferencens fem dage
  days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// Tidspunkter med 30 minutters intervaller
  timeSlots = [
    '08:30', '09:00', '09:30',
    '10:00', '10:30', '11:00',
    '11:30', '12:00', '12:30',
    '13:00', '13:30', '14:00',
    '14:30', '15:00', '15:30'
  ];

// Skemaets 16 rækker
  rows = Array.from({length: SLOT_ROWS}, (_, index) => index);


  //Sætter acitvitertene fra begge skemaer ind
  getScheduleSlots(): SharedScheduleItem[][] {
    const slots: SharedScheduleItem[][] = Array.from({length: 80}, () => []);
    this.items.forEach((activity) => {
      const dayIndex = this.days.indexOf(activity.day);
      if (dayIndex < 0 || dayIndex > 4) {
        return;
      }

      const rowIndex = rowIndexFor(activity.startTime);
      slots[rowIndex * 5 + dayIndex].push(activity);
    });
    return slots;
  }

  //Henter begge skemaer
  getSharedSchedule(templateId: number) {

    this.sharedSchedule.getSharedSchedule(templateId).subscribe((res: any) => {

      const personalActivities = Array.isArray(res[0])
        ? res[0]
        : (Array.isArray(res[0]?.activity) ? res[0].activity : []);
      const templateActivities = Array.isArray(res[1]?.templateSchedule?.activity)
        ? res[1].templateSchedule.activity
        : [];

      this.personalScheduleList.set(personalActivities);
      this.templateScheduleList.set(templateActivities);
      this.items = this.toScheduleItems(templateActivities, personalActivities);
    }, error => {
      console.error('Could not load schedules for preview:', error);
      this.loadError.set('Could not load the schedule preview.');
    });
  }

  private getSharedActivitiesPreview(): void {
    this.personalSchedule.getPersonalSchedule().subscribe({
      next: (schedule: any) => {
        const personalActivities = Array.isArray(schedule)
          ? schedule
          : (Array.isArray(schedule?.activity) ? schedule.activity : []);
        const sharedActivities = this.sharedActivities ?? [];
        this.personalScheduleList.set(personalActivities);
        this.templateScheduleList.set(sharedActivities);
        this.items = this.toScheduleItems(sharedActivities, personalActivities);
      },
      error: (error) => {
        console.error('Could not load schedules for preview:', error);
        // Still show the shared activities when a recipient has no accessible personal schedule.
        const sharedActivities = this.sharedActivities ?? [];
        this.personalScheduleList.set([]);
        this.templateScheduleList.set(sharedActivities);
        this.items = this.toScheduleItems(sharedActivities, []);
      }
    });
  }

  // Build preview items from the full schedules loaded by the popup, not partial list-page data.
  private toScheduleItems(templateActivities: any[], personalActivities: any[]): SharedScheduleItem[] {
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const valid = (activity: any) => activity.activityDate && activity.startTime && activity.endTime;
    const timeOf = (value: string) => value.includes('T') ? value.substring(11, 16) : value.substring(0, 5);
    const overlaps = (a: any, b: any) => a.startTime < b.endTime && b.startTime < a.endTime;
    const toItem = (activity: any, type: ScheduleItemType): SharedScheduleItem => ({
      activityId: activity.activityId,
      title: activity.title,
      speaker: activity.speaker ?? '',
      day: dayNames[new Date(`${activity.activityDate.substring(0, 10)}T00:00:00Z`).getUTCDay()],
      startTime: timeOf(activity.startTime),
      endTime: timeOf(activity.endTime),
      type,
      raw: activity
    });

    const validPersonalActivities = personalActivities.filter(valid);
    const templateActivityIds = new Set(templateActivities.map(activity => activity.activityId));
    const personalItems = validPersonalActivities
      .filter(activity => !templateActivityIds.has(activity.activityId))
      .map(activity => toItem(activity, 'mine'));
    const templateItems = templateActivities.filter(valid).map(activity => {
      const alreadyPersonal = validPersonalActivities.some(item => item.activityId === activity.activityId);
      const hasConflict = !alreadyPersonal &&
        validPersonalActivities.some(item => overlaps(activity, item));
      return toItem(activity, hasConflict ? 'conflict' : 'shared');
    });

    return [...personalItems, ...templateItems];
  }

  showConflicts = false;

  selectedItem: SharedScheduleItem | null = null;

  get conflictCount(): number {
    return this.items.filter(i => i.type === 'conflict').length;
  }

  toggleConflicts(): void {
    this.showConflicts = !this.showConflicts;
  }

  // Alle aktiviteter i en bestemt celle (dag + rækkenummer)
  itemsAt(day: string, row: number): SharedScheduleItem[] {
    return this.items.filter(i => i.day === day && this.rowOf(i.startTime) === row);
  }

  private rowOf(time: string): number {
    return rowIndexFor(time);
  }

  selectItem(item: SharedScheduleItem): void {
    if (this.isImported(item.activityId)) {
      return;
    }
    this.selectedItem = item;
  }


  isSelected(item: SharedScheduleItem): boolean {
    return this.selectedItem?.activityId === item.activityId;
  }

  cancelAdd(): void {
    this.selectedItem = null;
  }

  importActivity(): void {
    if (!this.selectedItem) {
      return;
    }

    // Importerer aktiviteten til Personal Schedule
    this.personalSchedule.importActivity(this.selectedItem.raw).subscribe((result: any) => {

      // Opdaterer begge skemaer
      if (this.sharedActivities !== null) {
        this.getSharedActivitiesPreview();
      } else {
        this.getSharedSchedule(this.templateId);
      }
      this.selectedItem = null;
    });
  }

  isImported(activityId: number): boolean {
    return this.personalScheduleList().some(
      item => item.activityId === activityId
    );
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedItem) {
      this.selectedItem = null;
    } else {
      this.close.emit();
    }
  }
}
