import { Routes } from '@angular/router';
import { dashboardRoutes } from './dashboard/dashboard.routes';
dashboardRoutes
export const routes: Routes = [
    {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
    {path: 'dashboard', loadChildren: (()=> dashboardRoutes)},
    {path: 'auth', loadChildren: () => import('./auth/auth.routes').then(m => m.authRoutes)},
];
