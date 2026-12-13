import {Component, Input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-schedule-preview',
  styleUrl: './schedule-preview.css',
  templateUrl: './schedule-preview.html',
})
export class SchedulePreview {

  //så man kan få de specifike skema
  @Input() item: any

  getScheduleSlots(item: any): any[][] {
    const slots: any[][] = Array.from({length: 40}, () => []);
    const activities = item.templateSchedule?.activity ?? [];
    const startDate = item.templateSchedule?.startDate?.substring(0, 10);
    if (!startDate) {
      return slots;
    }
    const firstDate = new Date(`${startDate}T00:00:00Z`);
    activities.forEach((activity: any) => {
      const activityDate = activity.activityDate?.substring(0, 10);
      if (!activityDate || !activity.startTime) {
        return;
      }
      const currentDate = new Date(`${activityDate}T00:00:00Z`);
      const dayIndex = Math.round(
        (currentDate.getTime() - firstDate.getTime()) / 86400000
      );
      if (dayIndex < 0 || dayIndex > 4) {
        return;
      }
      const time = activity.startTime.substring(11, 16);
      const [hours, minutes] = time.split(':').map(Number);
      const startMinutes = hours * 60 + minutes;
      const rowIndex = Math.floor((startMinutes - 570) / 90);
      if (rowIndex < 0 || rowIndex > 7) {
        return;
      }
      const slotIndex = rowIndex * 5 + dayIndex;
      slots[slotIndex].push(activity);
    });
    return slots;
  }
}
