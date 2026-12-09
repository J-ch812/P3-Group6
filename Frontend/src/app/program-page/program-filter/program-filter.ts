import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-program-filter',
  styleUrl: './program-filter.css',
  templateUrl: './program-filter.html',
})
export class ProgramFilter {

  // Receives the available activity types from ProgramPage.
  @Input() activityTypes: string[] = [];

// Receives the available themes from ProgramPage.
  @Input() themes: string[] = [];

// Stores the activity types selected by the user.
  selectedTypes: string[] = [];

// Stores the themes selected by the user.
  selectedThemes: string[] = [];

// Sends the selected activity types to ProgramPage.
// EventEmitter<string[]>: Emits an array of strings.
  @Output() typesChange = new EventEmitter<string[]>();

// Sends the selected themes to ProgramPage.
  @Output() themesChange = new EventEmitter<string[]>();

// boolean: A datatype that can be either true or false.
// Controls whether the type dropdown is open.
  isTypeDropdownOpen: boolean = false;

// Controls whether the theme dropdown is open.
  isThemeDropdownOpen: boolean = false;


// Opens or closes the type dropdown.
// !: Reverses the boolean value.
  openOrCloseTypeDropdown(): void {
    this.isTypeDropdownOpen = !this.isTypeDropdownOpen;
  }

// Opens or closes the theme dropdown.
  openOrCloseThemeDropdown(): void {
    this.isThemeDropdownOpen = !this.isThemeDropdownOpen;
  }

  //Koden til selectType i filtreringen
  // Selects or deselects an activity type.
  // type: The activity type selected by the user.
  // void: The method does not return a value.
  selectType(type: string): void {

    // includes(): Checks if the type is already selected.
    if (this.selectedTypes.includes(type)) {

      // indexOf(): Finds the position of the selected type.
      let index = this.selectedTypes.indexOf(type);

      // splice(): Removes one element at the given position.
      this.selectedTypes.splice(index, 1);

    } else {

      // push(): Adds the type to the array.
      this.selectedTypes.push(type);
    }

    // slice(): Creates a copy of the array.
    // emit(): Sends the selected types to ProgramPage.
    this.typesChange.emit(this.selectedTypes.slice());
  }

  //Koden til selectTheme i filtreringen
  // Selects or deselects a theme.
  // theme: The theme selected by the user.
  selectTheme(theme: string): void {

    // Checks if the theme is already selected.
    if (this.selectedThemes.includes(theme)) {

      // Finds the position of the selected theme.
      let index = this.selectedThemes.indexOf(theme);

      // Removes one theme at the given position.
      this.selectedThemes.splice(index, 1);

    } else {

      // Adds the theme to the array.
      this.selectedThemes.push(theme);
    }

    // Sends a copy of the selected themes to ProgramPage.
    this.themesChange.emit(this.selectedThemes.slice());
  }

  // Koden til select all types i filtreringen
  // Selects or deselects all available activity types.
  selectAllTypes(): void {

    // length: Returns the number of elements in an array.
    // Checks if all available types are already selected.
    if (this.selectedTypes.length === this.activityTypes.length) {

      // []: Creates an empty array to remove all selections.
      this.selectedTypes = [];

    } else {

      // slice(): Copies all available types into a new array.
      this.selectedTypes = this.activityTypes.slice();
    }

    // Sends a copy of the selected types to ProgramPage.
    this.typesChange.emit(this.selectedTypes.slice());
  }

  // Koden til select all themes i filtreringen
  // Selects or deselects all available themes.
  selectAllThemes(): void {

    // Checks if all available themes are already selected.
    if (this.selectedThemes.length === this.themes.length) {

      // Removes all selected themes.
      this.selectedThemes = [];

    } else {

      // Copies all available themes into the selected themes array.
      this.selectedThemes = this.themes.slice();
    }

    // Sends a copy of the selected themes to ProgramPage.
    this.themesChange.emit(this.selectedThemes.slice());
  }

}
