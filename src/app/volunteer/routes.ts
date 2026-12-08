import { Routes } from '@angular/router';
import { VolunteerDashboard } from './component/volunteer-dashboard/volunteer-dashboard';
import { provideStates } from '@ngxs/store';
import { VolunteerChildActivityState } from './state/volunteer-child-activity/volunteer-child-activity.state';

export const ROUTES: Routes = [
  {
    path: '',
    component: VolunteerDashboard,
    children: [
      {
        path: 'child-activities',
        loadComponent: () =>
          import('./component/child-activity/child-activity').then((m) => m.ChildActivity),
        providers: [provideStates([VolunteerChildActivityState])],
      },
    ],
  },
];
