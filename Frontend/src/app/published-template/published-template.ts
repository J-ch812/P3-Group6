//https://www.youtube.com/watch?v=DZrWzoW4_4M id
import {Component, OnInit, signal, TemplateRef} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Template} from '../Service/template';
import {Favorite} from '../Service/favorite';

@Component({
  imports: [RouterLink],
  selector: 'app-published-template',
  styleUrl: './published-template.css',
  templateUrl: './published-template.html',
})
export class PublishedTemplate implements OnInit {
  templateList = signal<any[]>([]);
  favoriteList = signal<any[]>([]);

//giver adgang til favorite-page.ts
  constructor(private favorite: Favorite, private template: Template, private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.getFavorite();

    //henter template id
    this.route.paramMap.subscribe(params => {
      let id = Number(params.get('id'));
      this.getTemplate(id);
    })
  }

  //henter templates fra backend go gemmer den i signal
  getTemplate(id: number) {
    this.template.getTemplateById(id).subscribe((result: any) => {
      this.templateList.set([result]);
    })
  }

  //henter Favorite fra backend go gemmer den i signal
  getFavorite() {
    this.favorite.getFavorite().subscribe((result: any) => {
      this.favoriteList.set(result);
    })
  }

  isFavorite(templateId: number): boolean {
    return this.favoriteList().some(item => item.templateId === templateId);
  }

  toggleButton(template: any) {
    if (this.isFavorite(template.templateId)) {
      this.favorite.removeFavorite(template.templateId).subscribe((result: any) => {
        this.getFavorite();
      });
    } else {
      this.favorite.addFavorite(template).subscribe((result: any) => {
        this.getFavorite()
      });
    }
  }
}
