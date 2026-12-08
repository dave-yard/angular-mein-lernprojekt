import { effect, Injectable, signal } from '@angular/core';

const localStorageKey = 'history';

@Injectable({
  providedIn: 'root',
})
export class CounterStorage {
  private getStorageList() {
    const raw = localStorage.getItem(localStorageKey);
    const parsed = raw ? (JSON.parse(raw) as number[]) : [];

    return parsed;
  }

  constructor() {
    effect(() => {
      localStorage.setItem(localStorageKey, JSON.stringify(this.history()));
    });
  }

  history = signal<number[]>(this.getStorageList());

  add(value: number) {
    this.history.update((list) => [...list, value]);
  }

  removeAt(indexToRemove: number) {
    this.history.update((list) => list.filter((_, i) => i !== indexToRemove));
  }
}
