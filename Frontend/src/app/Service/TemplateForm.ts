import {Injectable} from '@angular/core';

@Injectable({
  providedIn: "root"
})

export class TemplateForm {
  title: string = "";
  description: string = "";
  theme: string = "";
  conferenceName: string = "";
  templateSchedule:any ={
    activity:[]
  };
}
