import { HttpClient } from '@angular/common/http';
import { Component, effect, inject, signal } from '@angular/core';
import { Todo } from '../../services/todo-api';
import { toSignal } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';

const url = 'https://jsonplaceholder.typicode.com/todos?_limit=10';

@Component({
  imports: [],
  selector: 'app-todos-page',
  styleUrl: './todos-page.css',
  templateUrl: './todos-page.html',
})
export class TodosPage {
  private http = inject(HttpClient);
  isLoading = signal(true);

  todoList = toSignal(this.http.get<Todo[]>(url).pipe(finalize(() => this.isLoading.set(false))), {
    initialValue: [],
  });

  constructor() {
    effect(() => console.log(this.todoList()));
  }
}
