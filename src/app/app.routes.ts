import { Routes } from '@angular/router';
import { TrackerPage } from './pages/tracker-page/tracker-page';
import { StatsPage } from './pages/stats-page/stats-page';
import { TodosPage } from './pages/todos-page/todos-page';

export const routes: Routes = [
  { path: '', component: TrackerPage },
  {
    path: 'stats',
    component: StatsPage,
  },
  {
    path: 'todos',
    loadComponent: () => import('./pages/todos-page/todos-page').then((m) => m.TodosPage),
  },
  { path: '**', redirectTo: '' },
];
