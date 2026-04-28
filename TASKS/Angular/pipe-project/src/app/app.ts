import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PipeComponent } from '../components/pipe-component/pipe-component';
import { ReactiveForms } from '../components/reactive-forms/reactive-forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveForms],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pipe-project');
}
