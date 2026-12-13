import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { Sharedactivitypopup } from '../sharedactivitypopup/sharedactivitypopup';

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
export class Sharedschedulepopup {
  @Input() title = '';
  @Input() sharedBy = '';
  @Input() items: SharedScheduleItem[] = [];

  @Output() close = new EventEmitter<void>();

  @Output() addActivity = new EventEmitter<SharedScheduleItem>();

  days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  timeSlots = ['09:30', '11:00', '12:30', '14:00', '15:30', '17:00', '19:30'];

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
    const [h, m] = time.split(':').map(Number);
    const row = Math.floor((h * 60 + m - 570) / 90);
    return Math.min(Math.max(row, 0), this.timeSlots.length - 1);
  }

  selectItem(item: SharedScheduleItem): void {
    if (item.type === 'mine') {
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

  confirmAdd(): void {
    if (!this.selectedItem) {
      return;
    }
    this.addActivity.emit(this.selectedItem);
    this.selectedItem = null;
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
