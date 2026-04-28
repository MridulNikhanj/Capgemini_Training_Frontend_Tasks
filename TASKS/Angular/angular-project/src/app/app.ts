import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from '../components/nav/nav';
import { Main } from '../components/main/main';
import { Footer } from '../components/footer/footer';
import { DataBinding } from '../components/data-binding/data-binding';
import { Directives } from '../components/directives/directives';
import { Parent } from '../components/parent/parent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Directives, Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-project');
}
