//https://www.youtube.com/watch?v=0VaNzIMro_0&t=49s efter 4 min
// https://www.youtube.com/watch?v=nvQ386hSNxc filter efter 9 min

import {Component, OnInit, signal, computed} from '@angular/core';
import {Favorite} from '../Service/favorite';
import {Router, RouterLink} from '@angular/router';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {SearchBar} from '../program-page/search-bar/search-bar';
import {Template} from '../Service/template';
import {ProgramFilter} from '../program-page/program-filter/program-filter';
import {SchedulePreview} from './schedule-preview/schedule-preview';
import {PersonalSchedule} from '../Service/PersonalSchedule';
import {Sharedschedulepopup} from '../SharedSchedulePopup/sharedschedule';
import {Activity, Session} from '../program-page/program-page';
import {ShareLink} from '../Service/share-link';
import {MatIconModule} from '@angular/material/icon';

@Component({
  imports: [RouterLink, ProgramHeader, SearchBar, ProgramFilter, SchedulePreview, Sharedschedulepopup, MatIconModule],
  selector: 'app-all-templates',
  styleUrl: './all-templates.css',
  templateUrl: './all-templates.html',
})
export class AllTemplates implements OnInit {

  // Gemmer det, brugeren skriver i søgefeltet.
  searchQuery = signal<string>('');

  templateList = signal<any[]>([]);
  favoriteList = signal<any[]>([]);
  selectedTemplate = signal<any | null>(null);
  myActivities = signal<any[]>([]);

  //giver adgang til favorite-page.ts
  constructor(private favorite: Favorite, private template: Template, private personalSchedule: PersonalSchedule,
              private shareLink: ShareLink) {
  }

  ngOnInit() {
    this.getTemplate();
    this.getFavorite();
  }

  getTemplate() {
    this.template.getAllTemplates().subscribe((result: any) => {
      this.templateList.set(result);
      console.log(result);

    });

  }

  getTemplatesByTheme(theme: string) {
    return this.templateList().filter(
      item => item.theme === theme
    );
  }

  getFavorite() {
    this.favorite.getFavorite().subscribe((result: any) => {
      this.favoriteList.set(result);
      console.log(result);
    })
  }

  isFavorite(templateId: number): boolean {
    return this.favoriteList().some(item => item.templateId === templateId);
  }

  toggleButton(template: any) {
    console.log("Template", template);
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

  showMoreGames = false;
  showMoreBiolgy = false;

  toggleShowMoreGames() {
    this.showMoreGames = !this.showMoreGames;
  }

  toggleShowMoreBiolgy() {
    this.showMoreBiolgy = !this.showMoreBiolgy;
  }

  //filter Games templates udfra theme
  filteredGames = computed(() => this.filteredTemplates.filter(item => item.theme === "Games"));

  //filter Biology templates udfra theme
  filteredBiology = computed(() => this.filteredTemplates.filter(item => item.theme === "Biology"));

  //Filter popup
  // string[]: Et array, der kan indeholde flere strings -- Gemmer konferencens tilgængelige datoer, typer og temaer.
  // The shared ProgramFilter supplies the same theme choices as the activity page.
  themes: string[] = ['Games', 'Biology'];

  // Gemmer de typer og temaer, brugeren har valgt.
  selectedThemes: string[] = [];
  isFilterOpen = false;

  // The shared header button opens or closes the reusable theme filter.
  toggleFilter(): void {
    this.isFilterOpen = !this.isFilterOpen;
  }

  // Modtager og gemmer de valgte temaer fra TemplateFilter.
  // Stores theme selections emitted by the shared filter panel.
  onThemesChange(themes: string[]): void {
    this.selectedThemes = themes;
  }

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

  // Shares the published schedule page rather than the current filtered listing.
  shareTemplate(template: any): void {
    void this.shareLink.copy(`/published-template/${template.templateId}`);
  }

  // Modtager og gemmer brugerens søgning fra SearchBar.
  onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }

  // Returnerer sessioner med aktiviteter, der matcher brugerens valg.
  // get: Gør det muligt at tilgå resultatet som en property.
  get filteredTemplates(): any[] {

    // Fjerner mellemrum og konverterer søgningen til små bogstaver.
    const query = this.searchQuery().trim().toLowerCase();

    // Gemmer de any, der matcher filtreringen.
    const result: any[] = [];

    // Gennemgår alle template.
    for (const template of this.templateList()) {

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

      if (matchesSearch) {
        result.push(template);
      }
    }
    // Returnerer de filtrerede og sorterede sessioner.
    return result;
  }

}
