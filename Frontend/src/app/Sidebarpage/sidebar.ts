import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterOutlet, RouterLink, MatIconModule],
  standalone: true,
  selector: 'app-root',
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'

})
export class Sidebar{
templatesExpanded=false;
toggleTemplates() {
  this.templatesExpanded=!this.templatesExpanded;
}
}
