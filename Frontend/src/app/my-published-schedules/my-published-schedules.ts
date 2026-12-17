import {Component, computed, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Favorite} from '../Service/favorite';
import {PersonalSchedule} from '../Service/PersonalSchedule';
import {ShareLink} from '../Service/share-link';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {ProgramFilter} from '../program-page/program-filter/program-filter';
import {SearchBar} from '../program-page/search-bar/search-bar';
import {SchedulePreview} from '../all-templates/schedule-preview/schedule-preview';
import {Sharedschedulepopup, SharedScheduleItem} from '../SharedSchedulePopup/sharedschedule';
import {MatIconModule} from '@angular/material/icon';

@Component({
  imports: [
    RouterLink,
    ProgramHeader,
    ProgramFilter,
    SearchBar,
    SchedulePreview,
    Sharedschedulepopup,
    MatIconModule
  ],
  selector: 'app-my-published-schedules',
  standalone: true,
  styleUrl: '../favorite-page/favorite-page.css',
  templateUrl: './my-published-schedules.html'
})
export class MyPublishedSchedules implements OnInit {
  publishedTemplates = signal<any[]>([]);
  favoriteList = signal<any[]>([]);
  searchQuery = signal('');
  themes: string[] = [];
  selectedThemes: string[] = [];
  isFilterOpen = false;
  selectedTemplate = signal<any | null>(null);
  myActivities = signal<any[]>([]);
  loading = signal(true);

  popupItems = computed(() =>
    this.toPopupItems(this.selectedTemplate(), this.myActivities())
  );

  constructor(
    private favorite: Favorite,
    private personalSchedule: PersonalSchedule,
    private shareLink: ShareLink
  ) {}

  ngOnInit(): void {
    this.getPublishedTemplates();
    this.getFavorites();
  }

  getPublishedTemplates(): void {
    this.loading.set(true);
    this.favorite.getUploadedTemplates().subscribe({
      next: (templates: any[]) => {
        this.publishedTemplates.set(Array.isArray(templates) ? templates : []);
        this.updateThemes();
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Could not load published schedules:', error);
        this.publishedTemplates.set([]);
        this.loading.set(false);
      }
    });
  }

  getFavorites(): void {
    this.favorite.getFavorite().subscribe({
      next: (favorites: any) => {
        this.favoriteList.set(Array.isArray(favorites) ? favorites : []);
      },
      error: (error) => console.error('Could not load favorites:', error)
    });
  }

  private updateThemes(): void {
    this.themes = [...new Set(
      this.publishedTemplates()
        .map(template => template.theme)
        .filter((theme: unknown): theme is string =>
          typeof theme === 'string' && theme.length > 0
        )
    )];
  }

  toggleFilter(): void {
    this.isFilterOpen = !this.isFilterOpen;
  }

  onThemesChange(themes: string[]): void {
    this.selectedThemes = themes;
  }

  onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }

  filteredTemplates(): any[] {
    const query = this.searchQuery().trim().toLowerCase();

    return this.publishedTemplates().filter(template => {
      const matchesSearch = query === '' ||
        [template.title, template.description, template.theme]
          .some(value => typeof value === 'string' &&
            value.toLowerCase().includes(query));
      const matchesTheme =
        this.selectedThemes.length === 0 ||
        this.selectedThemes.includes(template.theme);

      return matchesSearch && matchesTheme;
    });
  }

  isFavorite(templateId: number): boolean {
    return this.favoriteList().some(template => template.templateId === templateId);
  }

  toggleFavorite(template: any): void {
    if (this.isFavorite(template.templateId)) {
      this.favorite.removeFavorite(template.templateId).subscribe({
        next: () => this.getFavorites()
      });
    } else {
      this.favorite.addFavorite(template).subscribe({
        next: () => this.getFavorites()
      });
    }
  }

  shareTemplate(template: any): void {
    void this.shareLink.copy(`/published-template/${template.templateId}`);
  }

  openPopup(template: any): void {
    this.personalSchedule.getPersonalSchedule().subscribe({
      next: (schedule: any) => {
        this.myActivities.set(
          Array.isArray(schedule) ? schedule : (schedule?.activity ?? [])
        );
        this.selectedTemplate.set(template);
      },
      error: (error) => {
        console.error('Could not load my schedule:', error);
        this.myActivities.set([]);
        this.selectedTemplate.set(template);
      }
    });
  }

  closePopup(): void {
    this.selectedTemplate.set(null);
  }

  private toPopupItems(template: any, mine: any[]): SharedScheduleItem[] {
    const templateActivities: any[] = template?.templateSchedule?.activity ?? [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const valid = (activity: any) =>
      activity.activityDate && activity.startTime && activity.endTime;
    const overlaps = (a: any, b: any) =>
      a.startTime < b.endTime && b.startTime < a.endTime;

    const toItem = (activity: any, type: SharedScheduleItem['type']):
      SharedScheduleItem => ({
      activityId: activity.activityId,
      title: activity.title,
      speaker: activity.speaker ?? '',
      day: dayNames[
        new Date(`${activity.activityDate.substring(0, 10)}T00:00:00Z`).getUTCDay()
      ],
      startTime: activity.startTime.substring(11, 16),
      endTime: activity.endTime.substring(11, 16),
      type,
      raw: activity
    });

    const validMine = mine.filter(valid);
    const templateIds = new Set(
      templateActivities.map(activity => activity.activityId)
    );
    const mineItems = validMine
      .filter(activity => !templateIds.has(activity.activityId))
      .map(activity => toItem(activity, 'mine'));
    const templateItems = templateActivities.filter(valid).map(activity => {
      const alreadyMine = validMine.some(
        mineActivity => mineActivity.activityId === activity.activityId
      );
      const hasConflict = !alreadyMine && validMine.some(
        mineActivity => overlaps(activity, mineActivity)
      );
      return toItem(activity, hasConflict ? 'conflict' : 'shared');
    });

    return [...mineItems, ...templateItems];
  }
}
