import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'patients',
    loadComponent: () =>
      import('./features/patients/patient-list/patient-list.component').then(
        (m) => m.PatientListComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'patients/add',
    loadComponent: () =>
      import('./features/patients/patient-add/patient-add.component').then(
        (m) => m.PatientAddComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'patients/:id',
    loadComponent: () =>
      import('./features/patients/patient-detail/patient-detail.component').then(
        (m) => m.PatientDetailComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'wards',
    loadComponent: () =>
      import('./features/wards/ward-management/ward-management.component').then(
        (m) => m.WardManagementComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'ehr/:id',
    loadComponent: () =>
      import('./features/ehr/ehr-view/ehr-view.component').then(
        (m) => m.EhrViewComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'billing/:id',
    loadComponent: () =>
      import('./features/billing/billing-summary/billing-summary.component').then(
        (m) => m.BillingSummaryComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'appointments',
    loadComponent: () =>
      import('./features/appointments/calendar/calendar.component').then(
        (m) => m.CalendarComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'pharmacy',
    loadComponent: () =>
      import('./features/pharmacy/pharmacy.component').then(
        (m) => m.PharmacyComponent,
      ),
    canActivate: [authGuard],
  },
];
