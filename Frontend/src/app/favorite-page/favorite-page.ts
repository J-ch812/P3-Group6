//1. https://www.youtube.com/watch?v=Yznk5Mpvf5Q&t=9s
//2. https://www.youtube.com/watch?v=rBSLNg2oFec&t=316s

import {Component, OnInit, computed, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {ProgramFilter} from '../program-page/program-filter/program-filter';
import {SearchBar} from '../program-page/search-bar/search-bar';
import {Favorite} from '../Service/favorite';
import {SchedulePreview} from '../all-templates/schedule-preview/schedule-preview';
import {ShareLink} from '../Service/share-link';
import {PersonalSchedule} from '../Service/PersonalSchedule';
import {Sharedschedulepopup, SharedScheduleItem} from '../SharedSchedulePopup/sharedschedule';


@Component({
  imports: [RouterLink, ProgramHeader, ProgramFilter, SearchBar, SchedulePreview, Sharedschedulepopup],
  selector: 'app-favorite',
  styleUrl: './favorite-page.css',
  templateUrl: './favorite-page.html',
})

export class FavoritePage implements OnInit {
  myTemplateList = signal<any[]>([]);
  favoriteList = signal<any[]>([]);
  // Tracks the schedule currently being previewed.
  // The popup is rendered only while a template is selected; the separate personal activities signal
  // lets the comparison update after the personal schedule has loaded without mutating the template.
  selectedTemplate = signal<any | null>(null);
  // Holds the personal activities used to compare against the selected template.
  // This is loaded when Preview is clicked and is kept separately so popup items can be recomputed
  // whenever either the selected template or the loaded personal schedule changes.
  myActivities = signal<any[]>([]);
  // Builds the popup's display items from the selected template and the personal schedule.
  // Angular recomputes this value when either source signal changes, keeping the preview in sync
  // with the latest selection and ensuring the popup receives one combined list.
  popupItems = computed(() => this.toPopupItems(this.selectedTemplate(), this.myActivities()));

  // Gemmer det, brugeren skriver i søgefeltet.
  searchQuery = signal<string>('');
  // Derives theme options from both template lists shown on this page.
  themes: string[] = [];
  selectedThemes: string[] = [];
  isFilterOpen = false;

  //giver adgang til favorite-page.ts

  constructor(
    private favorite: Favorite,
    private shareLink: ShareLink,
    private personalSchedule: PersonalSchedule
  ) {
  }

  ngOnInit() {
    this.getFavorite();
    this.getUploadedTemplates();
  }

  getUploadedTemplates() {
    this.favorite.getUploadedTemplates().subscribe((result: any) => {
      this.myTemplateList.set(result);
      this.updateThemes();
    })
  }

  getFavorite() {
    this.favorite.getFavorite().subscribe((result: any) => {
      this.favoriteList.set(result);
      this.updateThemes();
    })
  }

  private updateThemes(): void {
    const themes = [...this.myTemplateList(), ...this.favoriteList()]
      .map(template => template.theme)
      .filter((theme: unknown): theme is string => typeof theme === 'string' && theme.length > 0);
    this.themes = [...new Set(themes)];
  }

  // The shared header button toggles the page-specific filter panel.
  toggleFilter(): void {
    this.isFilterOpen = !this.isFilterOpen;
  }

  // Store theme selections emitted by the shared ProgramFilter.
  onThemesChange(themes: string[]): void {
    this.selectedThemes = themes;
  }

  // den allerede er gemt i favorite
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

  // Shares the schedule detail page from either favorites list.
  shareTemplate(template: any): void {
    void this.shareLink.copy(`/published-template/${template.templateId}`);
  }

  // Loads the personal schedule before opening the comparison preview.
  // The API may return either the activity array directly or an object containing `activity`.
  // If loading fails, report the error and still show the chosen template with no personal activities.
  openPopup(template: any): void {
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

  // Clears the selected template to dismiss the preview popup.
  // This resets the conditional popup state, allowing the user to close it and later open another schedule.
  closePopup(): void {
    this.selectedTemplate.set(null);
  }

  // Combines both schedules, marking template activities that overlap with yours as conflicts.
  // Activities must have a date and start/end times to appear. Personal activities already present in
  // the template are omitted from the personal-only entries; template activities are marked as conflicts
  // when their time interval overlaps a personal activity, otherwise they are marked as shared.
  // Each item retains its original activity in `raw`, which the popup needs if the user adds it.
  private toPopupItems(template: any, mine: any[]): SharedScheduleItem[] {
    const templateActivities: any[] = template?.templateSchedule?.activity ?? [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const valid = (activity: any) => activity.activityDate && activity.startTime && activity.endTime;
    const overlaps = (a: any, b: any) => a.startTime < b.endTime && b.startTime < a.endTime;
    const toItem = (activity: any, type: SharedScheduleItem['type']): SharedScheduleItem => ({
      activityId: activity.activityId,
      title: activity.title,
      speaker: activity.speaker ?? '',
      day: dayNames[new Date(`${activity.activityDate.substring(0, 10)}T00:00:00Z`).getUTCDay()],
      startTime: activity.startTime.substring(11, 16),
      endTime: activity.endTime.substring(11, 16),
      type,
      raw: activity
    });

    const validMine = mine.filter(valid);
    const templateIds = new Set(templateActivities.map(activity => activity.activityId));
    const mineItems = validMine
      .filter(activity => !templateIds.has(activity.activityId))
      .map(activity => toItem(activity, 'mine'));
    const templateItems = templateActivities.filter(valid).map(activity => {
      const alreadyMine = validMine.some(mineActivity => mineActivity.activityId === activity.activityId);
      const hasConflict = !alreadyMine && validMine.some(mineActivity => overlaps(activity, mineActivity));
      return toItem(activity, hasConflict ? 'conflict' : 'shared');
    });

    return [...mineItems, ...templateItems];
  }

  // Modtager og gemmer brugerens søgning fra SearchBar.
  onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }

  // Returnerer sessioner med aktiviteter, der matcher brugerens valg.
  // get: Gør det muligt at tilgå resultatet som en property.
  filteredTemplates(templates: any[]): any[] {

    // Fjerner mellemrum og konverterer søgningen til små bogstaver.
    const query = this.searchQuery().trim().toLowerCase();

    // Gemmer de any, der matcher filtreringen.
    const result: any[] = [];

    // Gennemgår alle template.
    for (const template of templates) {

      // Undersøger, om aktivitetens eller sessionens titel
      // Undersøger, om aktiviteten matcher brugerens søgning.
      let matchesSearch = false;

// En tom søgning betyder, at alle aktiviteter accepteres.
      if (query === '') {
        matchesSearch = true;

      } else {

        // Undersøger, om template titel matcher søgningen.
        if (template.title != null &&
          template.title.toLowerCase().includes(query)) {
          matchesSearch = true;
        }

        // Undersøger, om  template.description matcher søgningen.
        if (template.description != null &&
          template.description.toLowerCase().includes(query)) {
          matchesSearch = true;
        }

        // Undersøger, om template theme matcher søgningen.
        if (template.theme != null &&
          template.theme.toLowerCase().includes(query)) {
          matchesSearch = true;
        }
      }

      // Combine the selected template themes with the existing text search.
      const matchesTheme =
        this.selectedThemes.length === 0 ||
        this.selectedThemes.includes(template.theme);

      if (matchesSearch && matchesTheme) {
        result.push(template);
      }
    }
    // Returnerer de filtrerede og sorterede sessioner.
    return result;
  }


}
