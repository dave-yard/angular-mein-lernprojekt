import { Component, computed, signal, inject } from '@angular/core';
import { HistoryList } from '../../history-list/history-list';
import { CounterStorage } from '../../services/counter-storage';

@Component({
  selector: 'app-tracker-page',
  styleUrl: './tracker-page.css',
  imports: [HistoryList],
  templateUrl: './tracker-page.html',
})
export class TrackerPage {
  private storage = inject(CounterStorage);
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);

  increment() {
    this.count.update((value) => value + 1);
  }

  decrement() {
    if (this.count() > 0) {
      this.count.update((value) => value - 1);
    }
  }

  resetCount() {
    this.count.update((value) => 0);
    this.history.set([]);
  }

  history = this.storage.history;
  saveNumber() {
    console.log('try saving', this.count());
    this.storage.add(this.count());
  }

  deleteHistoryItem(indexToRemove: number) {
    //this.history.update((list) => list.filter((_, index) => index !== indexToRemove));
    this.storage.removeAt(indexToRemove);
  }
}
