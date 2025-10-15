import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
    {path: 'dashboard', loadChildren: () => import('./dashboard/dashboard.routes').then(m => m.dashboardRoutes)},
    {path: 'auth', loadChildren: () => import('./auth/auth.routes').then(m => m.authRoutes)},
];
