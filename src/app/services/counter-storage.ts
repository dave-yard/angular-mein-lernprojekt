import { effect, Injectable, signal } from '@angular/core';
import type { HistoryEntry } from '../models/history-entry';

const localStorageKey = 'history-entry';

@Injectable({
  providedIn: 'root',
})
export class CounterStorage {
  private getStorageList(): HistoryEntry[] {
    const raw = localStorage.getItem(localStorageKey);
    const parsed = raw ? (JSON.parse(raw) as HistoryEntry[]) : [];

    return parsed;
  }

  constructor() {
    effect(() => {
      localStorage.setItem(localStorageKey, JSON.stringify(this.history()));
    });
  }

  history = signal<HistoryEntry[]>(this.getStorageList());

  add(entry: HistoryEntry) {
    entry.createdAt = new Date().toISOString();
    this.history.update((list) => [...list, entry]);
  }

  removeAt(indexToRemove: number) {
    this.history.update((list) => list.filter((_, i) => i !== indexToRemove));
  }
}
