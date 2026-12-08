import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterOutlet, RouterLink, MatIconModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './HTML/app.html',
})
export class App {
  protected readonly title = signal('Frontend');
}
