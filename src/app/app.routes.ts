import { Routes } from '@angular/router';
import { VolList } from './pages/vol-list/vol-list';

export const routes: Routes = [
  { path: '', redirectTo: 'vols', pathMatch: 'full' },
  { path: 'vols', component: VolList },
  {
        path: 'vols/:id',
        loadComponent: () => import('./pages/vol-detail/vol-detail').then(m => m.VolDetail)
    },
  { path: '**', redirectTo: 'vols' },
];