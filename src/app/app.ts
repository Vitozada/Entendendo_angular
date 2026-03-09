import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Footer } from "./footer/footer";
import { News } from "./news/news";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, News],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto');
}
