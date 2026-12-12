
import { Component, signal } from "@angular/core";

import {ProgramHeader} from '../program-page/program-header/program-header';
import {SearchBar} from '../program-page/search-bar/search-bar';

@Component({
  selector: 'app-my-schedule',
  standalone: true,
  imports: [ ProgramHeader, SearchBar],
  templateUrl: './myschedule.html',
  styleUrl: './myschedule.css',
})
export class Myschedule{}

