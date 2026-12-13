//https://www.youtube.com/watch?v=G46fjVzQ7BQ&t=4844s 1:49:00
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
