import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LegalComponent } from './pages/legal/legal.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'privacidad', component: LegalComponent, data: { page: 'privacy' } },
  { path: 'terminos', component: LegalComponent, data: { page: 'terms' } },
  { path: '**', redirectTo: '' }
];
