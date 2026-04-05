import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatAnchor } from "@angular/material/button";
import { AuthService } from './services/auth.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, MatAnchor],
  templateUrl: './app.html'
})
export class App {
  // isActive = sessionStorage.getItem('token')? true : false
  protected readonly title = signal('quick-notes');
  private _router = inject(Router)
  authService = inject(AuthService)
  logout() {
    sessionStorage.removeItem('token')
    this.authService.isActive.set(false)
    this._router.navigate(['auth/login'])
  }
}
