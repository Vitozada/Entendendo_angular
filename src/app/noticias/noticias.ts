import { Component } from '@angular/core';
import { Header } from "../header/header";
import { News } from "../news/news";

@Component({
  selector: 'app-noticias',
  imports: [Header, News],
  templateUrl: './noticias.html',
  styleUrl: './noticias.css',
})
export class Noticias {

}
