import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CrimeSceneComponent } from './scenes/crime-scene/crime-scene.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CrimeSceneComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'sig-cluedo-halloween-2025';
}
