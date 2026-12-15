// Component: Definerer en Angular-komponent.
// Output: Gør det muligt at sende events til parent-komponenten.
// EventEmitter: Udsender events med tilhørende data.
import {Component, Output, Input, EventEmitter} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-search-bar',
  styleUrl: './search-bar.css',
  templateUrl: './search-bar.html',
})

export class SearchBar {

  // @Output(): Gør eventet tilgængeligt for ProgramPage.
  // EventEmitter<string>: Kan udsende en tekststreng.
  @Output() searchChange = new EventEmitter<string>();
  @Input() placeholder: string = "Search sessions, contents, people, notes, themes";

  // Modtager brugerens søgetekst gennem parameteren query.
  // void: Metoden returnerer ingen værdi.
  onSearch(query: string): void {

    // emit(): Sender søgeteksten til ProgramPage,
    // så de relevante sessioner kan filtreres.
    this.searchChange.emit(query);
  }
}
