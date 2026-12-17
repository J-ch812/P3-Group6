
import {Component, ElementRef, EventEmitter, HostListener, Input, OnChanges, Output, SimpleChanges} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-program-filter',
  styleUrl: './program-filter.css',
  templateUrl: './program-filter.html',
})

export class ProgramFilter implements OnChanges {
  constructor(private elementRef: ElementRef<HTMLElement>) {}

  // @Input(): Modtager tilgængelige typer og temaer fra ProgramPage.
  // Template pages hide activity types and reuse this component's theme filter.
  @Input() showActivityTypes = true;
  @Input() activityTypes: string[] = [];
  @Input() themes: string[] = [];
  // The shared header controls panel visibility; hiding it closes open menus.
  @Input() isOpen = true;

  // Gemmer brugerens valgte typer og temaer.
  selectedTypes: string[] = [];
  selectedThemes: string[] = [];

  // @Output(): Gør det muligt at sende data til parent-komponenten.
  // EventEmitter<string[]>: Sender et array af strings.
  // Emit selected options to the page that owns this filter.
  @Output() typesChange = new EventEmitter<string[]>();
  @Output() themesChange = new EventEmitter<string[]>();

  // Bestemmer, om dropdown-menuerne er åbne eller lukkede.
  // boolean: Kan enten være true eller false.
  isTypeDropdownOpen: boolean = false;
  isThemeDropdownOpen: boolean = false;

  // Keep nested dropdowns closed when the header hides this panel.
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']?.currentValue === false) {
      this.isTypeDropdownOpen = false;
      this.isThemeDropdownOpen = false;
    }
  }

  // Close only open selection menus when clicking outside them; keep the filter panel visible.
  @HostListener('document:click', ['$event'])
  closeWhenClickingOutside(event: MouseEvent): void {
    if (!this.isOpen) {
      return;
    }

    const target = event.target;
    if (!(target instanceof Node)) {
      return;
    }

    if (this.isTypeDropdownOpen && !this.isInsideDropdown(target, 'type')) {
      this.isTypeDropdownOpen = false;
    }
    if (this.isThemeDropdownOpen && !this.isInsideDropdown(target, 'theme')) {
      this.isThemeDropdownOpen = false;
    }
  }

  // Keep clicks on the matching toggle or inside its menu from dismissing that menu.
  private isInsideDropdown(target: Node, filterType: 'type' | 'theme'): boolean {
    const toggle = this.elementRef.nativeElement.querySelector(`[data-filter-toggle="${filterType}"]`);
    const menu = this.elementRef.nativeElement.querySelector(`[data-filter-menu="${filterType}"]`);
    return !!(toggle?.contains(target) || menu?.contains(target));
  }

  // Åbner eller lukker dropdown-menuen for typer.
  // !: Vender værdien fra true til false eller omvendt.
  openOrCloseTypeDropdown(): void {
    this.isTypeDropdownOpen = !this.isTypeDropdownOpen;
  }

  // Åbner eller lukker dropdown-menuen for temaer.
  openOrCloseThemeDropdown(): void {
    this.isThemeDropdownOpen = !this.isThemeDropdownOpen;
  }

  // Vælger eller fravælger en aktivitetstype.
  // void: Metoden returnerer ingen værdi.
  selectType(type: string): void {

    // includes(): Undersøger, om typen allerede er valgt.
    if (this.selectedTypes.includes(type)) {

      // indexOf(): Finder typens position i arrayet.
      const index = this.selectedTypes.indexOf(type);

      // splice(index, 1): Fjerner ét element fra den angivne position.
      this.selectedTypes.splice(index, 1);

    } else {

      // push(): Tilføjer typen til arrayet.
      this.selectedTypes.push(type);
    }

    // slice(): Opretter en kopi af arrayet.
    // emit(): Sender kopien til ProgramPage.
    // Emit the selected types to the page that owns this filter.
    this.typesChange.emit(this.selectedTypes.slice());
  }

  // Vælger eller fravælger et tema.
  selectTheme(theme: string): void {

    if (this.selectedThemes.includes(theme)) {

      const index = this.selectedThemes.indexOf(theme);
      this.selectedThemes.splice(index, 1);

    } else {

      this.selectedThemes.push(theme);
    }

    // Emit the selected themes to the page that owns this filter.
    this.themesChange.emit(this.selectedThemes.slice());
  }

  // Vælger eller fravælger alle aktivitetstyper.
  selectAllTypes(): void {

    // length: Antallet af elementer i et array.
    // ===: Undersøger, om værdierne er strengt ens.
    if (this.selectedTypes.length === this.activityTypes.length) {

      // []: Opretter et tomt array, så alle valg fjernes.
      this.selectedTypes = [];

    } else {

      // Kopierer alle tilgængelige typer til selectedTypes.
      this.selectedTypes = this.activityTypes.slice();
    }

    this.typesChange.emit(this.selectedTypes.slice());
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
