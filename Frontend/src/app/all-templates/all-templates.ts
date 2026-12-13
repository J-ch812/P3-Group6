//https://www.youtube.com/watch?v=0VaNzIMro_0&t=49s efter 4 min
// https://www.youtube.com/watch?v=nvQ386hSNxc filter efter 9 min

import {Component, OnInit, signal, computed} from '@angular/core';
import {Favorite} from '../Service/favorite';
import {RouterLink} from '@angular/router';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {SearchBar} from '../program-page/search-bar/search-bar';
import {Template} from '../Service/template';
import {TemplateFilter} from './template-filter/template-filter';
import {SchedulePreview} from './schedule-preview/schedule-preview';

@Component({
  imports: [RouterLink, ProgramHeader, SearchBar, TemplateFilter, SchedulePreview],
  selector: 'app-all-templates',
  styleUrl: './all-templates.css',
  templateUrl: './all-templates.html',
})
export class AllTemplates implements OnInit {

  templateList = signal<any[]>([]);
  favoriteList = signal<any[]>([]);

  //giver adgang til favorite-page.ts
  constructor(private favorite: Favorite, private template: Template) {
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
  filteredGames = computed(() => this.templateList().filter(item => item.theme === "Games"));

  //filter Biology templates udfra theme
  filteredBiology = computed(() => this.templateList().filter(item => item.theme === "Biology"));

  //Filter popup
  // string[]: Et array, der kan indeholde flere strings -- Gemmer konferencens tilgængelige datoer, typer og temaer.
  themes: string[] = ['Games', 'Biology'];

  // Gemmer de typer og temaer, brugeren har valgt.
  selectedThemes: string[] = [];

// Modtager og gemmer de valgte temaer fra TemplateFilter.
  onThemesChange(themes: string[]): void {
    this.selectedThemes = themes;
  }
}
