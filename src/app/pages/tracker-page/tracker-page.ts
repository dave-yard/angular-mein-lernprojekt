import { Component, computed, signal, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HistoryList } from '../../history-list/history-list';
import { CounterStorage } from '../../services/counter-storage';

@Component({
  selector: 'app-tracker-page',
  styleUrl: './tracker-page.css',
  imports: [HistoryList, ReactiveFormsModule],
  templateUrl: './tracker-page.html',
})
export class TrackerPage {
  private storage = inject(CounterStorage);
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);
  form = new FormGroup({
    label: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
  });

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
    if (this.form.invalid) return;

    const { label } = this.form.getRawValue();
    this.storage.add({
      id: crypto.randomUUID(),
      label,
      value: this.count(),
      createdAt: new Date().toISOString(),
    });
    this.form.reset();
  }

  deleteHistoryItem(indexToRemove: number) {
    //this.history.update((list) => list.filter((_, index) => index !== indexToRemove));
    this.storage.removeAt(indexToRemove);
  }
}
