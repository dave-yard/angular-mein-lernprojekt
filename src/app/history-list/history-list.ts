import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-history-list',
  styleUrl: './history-list.css',
  templateUrl: './history-list.html',
})
export class HistoryList {
  items = input.required<number[]>();
  removeIndex = output<number>();
}
