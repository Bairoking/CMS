import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,   // <-- THIS WAS MISSING
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']   // use styleUrls instead of styleUrl
})
export class AppComponent {
  protected readonly title = signal('cms-frontend');
}
