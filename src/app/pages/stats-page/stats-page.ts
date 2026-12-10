import { Component, computed, inject } from '@angular/core';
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

  readonly totalCount = computed(() => this.history().length);
  readonly maxValue = computed(() => {
    const list = this.history();
    if (list.length == 0) return 0;
    return Math.max(...list.map((item) => item.value));
  });

  readonly minValue = computed(() => {
    const list = this.history();
    if (list.length == 0) return 0;
    return Math.min(...list.map((item) => item.value));
  });

  readonly averageValue = computed(() => {
    const list = this.history();
    if (list.length == 0) return 0;
    const sum = list.reduce((acc, item) => acc + item.value, 0);
    return sum / list.length;
  });
}
