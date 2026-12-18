import {Component, OnInit, signal} from '@angular/core';
import {CreateTemplateSchedule} from './create-template-schedule/create-template-schedule';
import {Template} from '../Service/template';
import {TemplateForm} from '../Service/TemplateForm';
import {FormsModule} from '@angular/forms';
import {NotificationPopup} from '../notification-popup/notification-popup';
import {RouterLink, Router} from '@angular/router';
import {ProgramHeader} from '../program-page/program-header/program-header';
import {MatIconModule} from '@angular/material/icon';

@Component({
  imports: [RouterLink, CreateTemplateSchedule, FormsModule, NotificationPopup, ProgramHeader, MatIconModule],
  selector: 'app-create-template',
  styleUrl: './create-template.css',
  templateUrl: './create-template.html',
})

export class CreateTemplate implements OnInit {
  // create a new object of TemplateForm
  templateform: TemplateForm = new TemplateForm();

  // Giver adgang til Template Service
  constructor(private template: Template, private router: Router) {
  }

  ngOnInit() {
  }

  message = signal("");

  // Kaldes hver gang en aktivitet tilføjes eller fjernes i skemaet
  onScheduleChange(activities: any[]) {
    this.templateform.templateSchedule = {activity: activities};
  }

  onSubmit() {
    if (this.templateform.templateSchedule.activity.length === 0) {
      this.message.set("At least one activity has to be added to the schedule.");
      setTimeout(() => {
        this.message.set("");
      }, 5000);
      return;
    }

    this.template.createTemplates(this.templateform).subscribe({
      next: (result) => {
        this.message.set("Schedule successfully published.");
        setTimeout(() => {
          this.router.navigate(['/favorite']);
        }, 4000);
      },
      error: (error) => {
        this.message.set("Schedule could not be published. Make sure you have filled out all the required fields.");
        setTimeout(() => {
          this.message.set("");
        }, 5000);
      }
    })
  }

}
