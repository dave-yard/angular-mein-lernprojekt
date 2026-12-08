import { Component, inject } from '@angular/core';
import { CounterStorage } from '../../services/counter-storage';

@Component({
  imports: [],
  selector: 'app-stats-page',
  styleUrl: './stats-page.css',
  templateUrl: './stats-page.html',
})
export class StatsPage {
  private storage = inject(CounterStorage);
  private history = this.storage.history;
}
