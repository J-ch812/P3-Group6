//https://www.youtube.com/watch?v=oU84v2clPXM&t=69s

import {Injectable} from '@angular/core';
import {forkJoin} from 'rxjs';
import {PersonalSchedule} from './PersonalSchedule';
import {Template} from './template';

@Injectable({
  providedIn: 'root'
})
export class SharedSchedule {
  constructor(private personalSchedule: PersonalSchedule, private template: Template) {
  }

  // Henter Personal Schedule og den valgte Template
  getSharedSchedule(templateId: number) {

    //henter både personalSchedule og dne valgte template
    let observableOne = this.personalSchedule.getPersonalSchedule();
    let observableTwo = this.template.getTemplateById(templateId);
    return forkJoin([observableOne, observableTwo]);
  }
}
