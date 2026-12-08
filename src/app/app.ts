import { Component, computed, signal, inject } from '@angular/core';
import { TrackerPage } from './pages/tracker-page/tracker-page';

@Component({
  selector: 'app-root',
  imports: [TrackerPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
