import { Routes } from '@angular/router';
import { TrackerPage } from './pages/tracker-page/tracker-page';
import { StatsPage } from './pages/stats-page/stats-page';

export const routes: Routes = [
  { path: '', component: TrackerPage },
  {
    path: 'stats',
    loadComponent: () => import('./pages/stats-page/stats-page').then((m) => m.StatsPage),
  },
  { path: '**', redirectTo: '' },
];
