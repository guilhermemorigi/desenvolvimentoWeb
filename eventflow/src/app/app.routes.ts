import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'eventos',
    loadComponent: () =>
      import('./pages/events/event-list/event-list.component').then(
        (m) => m.EventListComponent,
      ),
  },
  {
    path: 'eventos/novo',
    loadComponent: () =>
      import('./pages/events/event-form/event-form.component').then(
        (m) => m.EventFormComponent,
      ),
  },
  {
    path: 'eventos/:id/editar',
    loadComponent: () =>
      import('./pages/events/event-form/event-form.component').then(
        (m) => m.EventFormComponent,
      ),
  },
  {
    path: 'eventos/:id/participantes',
    loadComponent: () =>
      import('./pages/participants/participant-list/participant-list.component').then(
        (m) => m.ParticipantListComponent,
      ),
  },
  {
    path: 'eventos/:id',
    loadComponent: () =>
      import('./pages/events/event-detail/event-detail.component').then(
        (m) => m.EventDetailComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];
