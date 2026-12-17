//https://www.youtube.com/watch?v=DZrWzoW4_4M id
import {Component, OnInit, signal, computed} from '@angular/core';
import {ActivatedRoute, RouterLink,} from '@angular/router';
import {Location} from '@angular/common';
import {Template} from '../Service/template';
import {Favorite} from '../Service/favorite';
import {PaperTalkPopup} from '../paper-talk/paper-talk-popup/paper-talk-popup';
import {PersonalSchedule} from '../Service/PersonalSchedule';
import {rowIndexFor, mondayOf, dayIndexFor, SLOT_ROWS} from '../Service/schedule-slots';
import {Sharedschedulepopup, SharedScheduleItem} from '../SharedSchedulePopup/sharedschedule';
import {ShareLink} from '../Service/share-link';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {MatIconModule} from '@angular/material/icon';

@Component({
  imports: [Sharedschedulepopup, PaperTalkPopup, ProgramHeader, MatIconModule],
  selector: 'app-published-template',
  styleUrl: './published-template.css',
  templateUrl: './published-template.html',
})
export class PublishedTemplate implements OnInit {
  templateList = signal<any[]>([]);
  favoriteList = signal<any[]>([]);

//giver adgang til favorite-page.ts ++++
  constructor(private favorite: Favorite, private template: Template, private route: ActivatedRoute,
              private personalSchedule: PersonalSchedule, private shareLink: ShareLink,
              private location: Location) {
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
    const slots: any[][] = Array.from({length: 80}, () => []);
    const activities = item.templateSchedule?.activity ?? [];

    // If the template has no startDate, use the Monday of the earliest activity's week
    let startDate = item.templateSchedule?.startDate?.substring(0, 10);

    const dates = activities
      .map((a: any) => a.activityDate?.substring(0, 10))
      .filter((d: string | undefined) => !!d)
      .sort();

    if (dates.length === 0) {
      return slots;
    }
    const firstDate = mondayOf(dates[0]);

    activities.forEach((activity: any) => {
      const activityDate = activity.activityDate?.substring(0, 10);

      if (!activityDate || !activity.startTime) {
        return;
      }
      const dayIndex = dayIndexFor(activityDate, firstDate)

      //tjekker om activiteten er mellem man -fre
      if (dayIndex < 0 || dayIndex > 4) {
        return;
      }

      //finder actvititens række og placere den
      const rowIndex = rowIndexFor(activity.startTime);
      slots[rowIndex * 5 + dayIndex].push(activity);
    });
    return slots;
  }

  // ---------- Shared schedule popup (åbnes af "Preview Schedule") ----------
  selectedTemplate = signal<any | null>(null);
  myActivities = signal<any[]>([]);          // aktiviteterne i mit eget skema
  popupItems = computed(() => this.toPopupItems(this.selectedTemplate(), this.myActivities()));

  // Henter mit skema, så templaten kan sammenlignes med det, og åbner derefter popup'en
  openPopup(template: any) {
    this.personalSchedule.getPersonalSchedule().subscribe({
      next: (schedule: any) => {
        this.myActivities.set(Array.isArray(schedule) ? schedule : (schedule?.activity ?? []));
        this.selectedTemplate.set(template);
      },
      error: (err) => {
        console.error('Could not load my schedule:', err);
        this.myActivities.set([]);
        this.selectedTemplate.set(template);
      }
    });
  }

  closePopup() {
    this.selectedTemplate.set(null);
  }

  // Dobbeltklik i popup'en: læg aktiviteten i mit personlige skema
  addToMySchedule(item: SharedScheduleItem) {
    this.personalSchedule.importActivity(item.raw).subscribe({
      next: () => this.closePopup(),
      error: (err) => console.error('Could not add activity:', err)
    });
  }

  // Blå   = aktivitet i mit skema
  // Orange = aktivitet fra templaten (også dem jeg allerede har)
  // Rød   = aktivitet fra templaten, der overlapper med noget i mit skema
  private toPopupItems(template: any, mine: any[]): SharedScheduleItem[] {
    const templateActivities: any[] = template?.templateSchedule?.activity ?? [];
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const valid = (a: any) => a.activityDate && a.startTime && a.endTime;
    const overlaps = (a: any, b: any) => a.startTime < b.endTime && b.startTime < a.endTime;

    const toItem = (a: any, type: SharedScheduleItem['type']): SharedScheduleItem => ({
      activityId: a.activityId,
      title: a.title,
      speaker: a.speaker ?? '',
      day: dayNames[new Date(`${a.activityDate.substring(0, 10)}T00:00:00Z`).getUTCDay()],
      startTime: a.startTime.substring(11, 16),
      type,
      raw: a
    });

    const mineValid = mine.filter(valid);
    const templateIds = new Set(templateActivities.map(a => a.activityId));

    // Mine aktiviteter (dem der også ligger i templaten vises som orange i stedet)
    const mineItems = mineValid
      .filter(a => !templateIds.has(a.activityId))
      .map(a => toItem(a, 'mine'));

    const templateItems = templateActivities.filter(valid).map(a => {
      const alreadyMine = mineValid.some(m => m.activityId === a.activityId);
      const clashes = !alreadyMine && mineValid.some(m => overlaps(a, m));
      return toItem(a, clashes ? 'conflict' : 'shared');
    });

    return [...mineItems, ...templateItems];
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

  // Shares the currently displayed curated schedule by its stable route ID.
  shareTemplate(template: any): void {
    void this.shareLink.copy(`/published-template/${template.templateId}`);
  }

  goBack(): void {
    this.location.back();
  }

  //activity popup
  isPopupOpen = false;
  ChosenActivity: any;

  //activity: any så metoden får den activitet man har trykket på
  togglePopup(activity: any): void {
    this.isPopupOpen = !this.isPopupOpen;
    this.ChosenActivity = activity;
  }
}
