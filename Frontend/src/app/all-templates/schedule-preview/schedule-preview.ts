import {Component, Input} from '@angular/core';
import {rowIndexFor, mondayOf, dayIndexFor} from '../../Service/schedule-slots';

@Component({
  imports: [],
  selector: 'app-schedule-preview',
  styleUrl: './schedule-preview.css',
  templateUrl: './schedule-preview.html',
})
export class SchedulePreview {

  //så man kan få de specifike skema
  @Input() item: any

  // Placerer aktiviteterne i templatens skema
  getScheduleSlots(item: any): any[][] {

    const slots: any[][] = Array.from({length: 80}, () => []);

    const activities = item.templateSchedule?.activity ?? [];

    // Finder datoerne for aktiviteterne
    const dates = activities
      .map((a: any) => a.activityDate?.substring(0, 10))
      .filter((d: string | undefined) => !!d)
      .sort();

    if (dates.length === 0) {
      return slots;
    }

    // Finder mandagen i konferencens uge
    const firstDate = mondayOf(dates[0]);

    activities.forEach((activity: any) => {

      const activityDate = activity.activityDate?.substring(0, 10);

      if (!activityDate || !activity.startTime) {
        return;
      }

      // Finder aktivitetens ugedag
      const dayIndex = dayIndexFor(activityDate, firstDate);

      if (dayIndex < 0 || dayIndex > 4) {
        return;
      }

      // Finder aktivitetens række
      const rowIndex = rowIndexFor(activity.startTime);

      // Placerer aktiviteten i skemaet
      slots[rowIndex * 5 + dayIndex].push(activity);
    });

    return slots;
  }
}
