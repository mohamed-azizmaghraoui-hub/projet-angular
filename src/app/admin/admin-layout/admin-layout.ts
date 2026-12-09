import { Component } from '@angular/core';
import { Routes, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {}

// Routes enfants de l'administration (chargées avec loadChildren)
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('../dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'users',
        loadComponent: () => import('../users/users').then(m => m.Users),
      },
      {
        path: 'conferences/ajouter',
        loadComponent: () => import('../add-conference/add-conference').then(m => m.AddConference),
      },
    ],
  },
];