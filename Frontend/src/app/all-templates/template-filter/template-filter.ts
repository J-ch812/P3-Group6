import {Component, Input, Output, EventEmitter} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-template-filter',
  styleUrl: './template-filter.css',
  templateUrl: './template-filter.html',
})

export class TemplateFilter {

  // @Input(): Modtager tilgængelige temaer fra ProgramPage.
  @Input() themes: string[] = [];

  // Gemmer brugerens valgte temaer.
  selectedThemes: string[] = [];

  // @Output(): Gør det muligt at sende data til parent-komponenten.
  // EventEmitter<string[]>: Sender et array af strings.
  @Output() themesChange = new EventEmitter<string[]>();

  // Bestemmer, om dropdown-menuerne er åbne eller lukkede.
  // boolean: Kan enten være true eller false.
  isThemeDropdownOpen: boolean = false;

  // Åbner eller lukker dropdown-menuen for temaer.
  openOrCloseThemeDropdown(): void {
    this.isThemeDropdownOpen = !this.isThemeDropdownOpen;
  }

  // Vælger eller fravælger et tema.
  selectTheme(theme: string): void {

    if (this.selectedThemes.includes(theme)) {

      const index = this.selectedThemes.indexOf(theme);
      this.selectedThemes.splice(index, 1);

    } else {

      this.selectedThemes.push(theme);
    }

    // Sender de valgte temaer til ProgramPage.
    this.themesChange.emit(this.selectedThemes.slice());
  }

  // Vælger eller fravælger alle temaer.
  selectAllThemes(): void {

    if (this.selectedThemes.length === this.themes.length) {

      this.selectedThemes = [];

    } else {

      this.selectedThemes = this.themes.slice();
    }

    this.themesChange.emit(this.selectedThemes.slice());
  }
}
