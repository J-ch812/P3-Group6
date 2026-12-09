// Imports Angular tools for creating components and emitting events to the parent component.
import { Component, Output, EventEmitter } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-search-bar',
  styleUrl: './search-bar.css',
  templateUrl: './search-bar.html',
})
export class SearchBar {

  // Sends the search query to the parent component.
  @Output() searchChange = new EventEmitter<string>();

  // Passes the user's search input to ProgramPage for filtering sessions.
  onSearch(query: string): void {
    this.searchChange.emit(query);
  }

}

