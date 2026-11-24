import { Routes } from '@angular/router';
import { ManagerDashboard } from './components/manager-dashboard/manager-dashboard';
import { provideStates } from '@ngxs/store';
import { TeamsManagementState } from './state/teams-management.state';

export const ROUTES: Routes = [
  {
    path: '',
    component: ManagerDashboard,
    providers: [provideStates([TeamsManagementState])],
    children: [
      {
        path: 'teams',
        loadComponent: () =>
          import('./components/teams-management/teams-management').then((m) => m.TeamsManagement),
      },
    ],
  },
];
