import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth-guard';

export const routes: Routes = [
  { path: 'home', loadComponent: () => import('./core/home/home').then(comp => comp.Home), canActivate:[authGuard] },
  { path: 'home/notes', loadComponent: () => import('./core/home/notes/notes').then(comp => comp.Notes) , canActivate:[authGuard] },
  { path: 'home/notes/:id', loadComponent: () => import('./core/home/note-details/note-details').then(comp => comp.NoteDetails) , canActivate:[authGuard] },
  { path: 'auth/login', loadComponent: () => import('./auth/login/login').then(comp => comp.Login) },
  { path: 'auth/signup', loadComponent: () => import('./auth/signup/signup').then(comp => comp.Signup) },
  { path: 'auth', redirectTo: 'auth/login', pathMatch: 'full' },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];
