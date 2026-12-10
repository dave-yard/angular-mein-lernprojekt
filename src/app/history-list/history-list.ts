import { Component, input, output } from '@angular/core';
import { HistoryEntry } from '../models/history-entry';

@Component({
  imports: [],
  selector: 'app-history-list',
  styleUrl: './history-list.css',
  templateUrl: './history-list.html',
})
export class HistoryList {
  items = input.required<HistoryEntry[]>();
  removeIndex = output<number>();
}
