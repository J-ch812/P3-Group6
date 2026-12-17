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
  @Input() items: SharedScheduleItem[] = [];
  @Input() templateId!: number;

  @Output() close = new EventEmitter<void>();
  @Output() addActivity = new EventEmitter<SharedScheduleItem>();

  constructor(private sharedSchedule: SharedSchedule, private personalSchedule: PersonalSchedule
  ) {
  }

  // Gemmer aktiviteterne fra mit personlige og template skema
  personalScheduleList = signal<any[]>([]);
  templateScheduleList = signal<any[]>([]);

  ngOnInit() {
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

      // Gemmer aktiviteterne fra Personal Schedule og template
      this.personalScheduleList.set(res[0]);
      this.templateScheduleList.set(res[1].templateSchedule.activity);
    });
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
      this.getSharedSchedule(this.templateId);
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
