//https://www.youtube.com/watch?v=DZrWzoW4_4M id
import {Component, OnInit, signal, TemplateRef} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Template} from '../Service/template';
import {Favorite} from '../Service/favorite';

@Component({
  imports: [RouterLink],
  selector: 'app-published-template',
  styleUrl: './published-template.css',
  templateUrl: './published-template.html',
})
export class PublishedTemplate implements OnInit {
  templateList = signal<any[]>([]);
  favoriteList = signal<any[]>([]);

//giver adgang til favorite-page.ts
  constructor(private favorite: Favorite, private template: Template, private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.getFavorite();

    //henter template id
    this.route.paramMap.subscribe(params => {
      let id = Number(params.get('id'));
      this.getTemplate(id);
    })
  }

  //henter templates fra backend go gemmer den i signal
  getTemplate(id: number) {
    this.template.getTemplateById(id).subscribe((result: any) => {
      this.templateList.set([result]);
    })
  }
  getScheduleSlots(item: any): any[][] {
    const slots: any[][] = Array.from({ length: 40 }, () => []);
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

  //henter Favorite fra backend go gemmer den i signal
  getFavorite() {
    this.favorite.getFavorite().subscribe((result: any) => {
      this.favoriteList.set(result);
    })
  }
  weekdays: any[] = [];
  timeLabels: string[] = [
    '09:30', '11:00', '12:30', '14:00',
    '15:30', '17:00', '18:30', '20:00'
  ];
  get activities(): any[] {
    return this.templateList()[0]?.templateSchedule?.activity ?? [];
  }
  activitiesForDay(date: string): any[] {
    return this.activities.filter((activity: any) =>
      activity.activityDate === date
    );
  }
  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short'
    });
  }
  formatTime(time: string): string {
    return time?.slice(0, 5) ?? '';
  }
  topPercent(activity: any): number {
    const start = this.toMinutes(activity.startTime);
    const firstTime = this.toMinutes(this.timeLabels[0]);
    const slotDuration = 90;
    return ((start - firstTime) / (8 * slotDuration)) * 100;
  }
  heightPercent(activity: any): number {
    const start = this.toMinutes(activity.startTime);
    const end = this.toMinutes(activity.endTime);
    return ((end - start) / (8 * 90)) * 100;
  }
  private toMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  isFavorite(templateId: number): boolean {
    return this.favoriteList().some(item => item.templateId === templateId);
  }

  toggleButton(template: any) {
    if (this.isFavorite(template.templateId)) {
      this.favorite.removeFavorite(template.templateId).subscribe((result: any) => {
        this.getFavorite();
      });
    } else {
      this.favorite.addFavorite(template).subscribe((result: any) => {
        this.getFavorite()
      });
    }
  }
}
