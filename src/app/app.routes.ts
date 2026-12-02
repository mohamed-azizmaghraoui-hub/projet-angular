import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  // Chargé dès le démarrage (eager) : page d'accueil
  { path: '', component: Home, pathMatch: 'full' },

  // Fonctionnalité simple (une seule page) -> loadComponent
  {
    path: 'conferences',
    loadComponent: () =>
      import('./conference-list/conference-list').then(m => m.ConferenceList),
  },
  {
    path: 'paiement',
    loadComponent: () => import('./paiement/paiement').then(m => m.Paiement),
  },

  // Fonctionnalité complète (plusieurs pages) -> loadChildren
  {
    path: 'admin',
loadChildren: () => import('./admin/admin-layout/admin-layout').then(m => m.ADMIN_ROUTES),  },
  // Route paramétrée : /inscription/1, /inscription/2 ...
  {
    path: 'inscription/:id',
    loadComponent: () => import('./inscription/inscription').then(m => m.Inscription),
  },

  
  { path: '**', redirectTo: '' },
];