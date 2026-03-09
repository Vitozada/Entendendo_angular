import { Component } from '@angular/core';

@Component({
  selector: 'app-news',
  imports: [],
  templateUrl: './news.html',
  styleUrl: './news.css',
})
export class News {

noticia = {
  titulo:'Noticia 1', 
  conteudo: 'Conteudo da primeira noticia'
}

}
