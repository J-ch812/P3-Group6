//1. https://www.youtube.com/watch?v=Yznk5Mpvf5Q&t=9s
//2. https://www.youtube.com/watch?v=rBSLNg2oFec&t=316s

import {Component, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {ProgramFilter} from '../program-page/program-filter/program-filter';
import {SearchBar} from '../program-page/search-bar/search-bar';
import {Favorite} from '../Service/favorite';
import {SchedulePreview} from '../all-templates/schedule-preview/schedule-preview';
import {ShareLink} from '../Service/share-link';



@Component({
  imports: [RouterLink, ProgramHeader, ProgramFilter, SearchBar, SchedulePreview],
  selector: 'app-favorite',
  styleUrl: './favorite-page.css',
  templateUrl: './favorite-page.html',
})

export class FavoritePage implements OnInit {
  myTemplateList = signal<any[]>([]);
  favoriteList = signal<any[]>([]);

  // Gemmer det, brugeren skriver i søgefeltet.
  searchQuery = signal<string>('');
  // Derives theme options from both template lists shown on this page.
  themes: string[] = [];
  selectedThemes: string[] = [];
  isFilterOpen = false;

  //giver adgang til favorite-page.ts

  constructor(private favorite: Favorite, private shareLink: ShareLink) {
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
