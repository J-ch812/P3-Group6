import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatIconModule} from "@angular/material/icon";
import {MySchedule} from './myschedule';


@Component({
  imports: [RouterOutlet,MatIconModule,MySchedule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './HTML/app.html',
})
export class App {
  protected readonly title = signal('Frontend');



}
