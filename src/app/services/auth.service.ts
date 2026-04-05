import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient)
  isActive = signal<boolean>(sessionStorage.getItem('token') ? true : false)

  login() {
    let body = {
      username: 'emilys',
      password: 'emilyspass',
    }
    return this.http.post('https://dummyjson.com/auth/login', body).pipe(map((res: any) => {
      if (res.accessToken) {
        sessionStorage.setItem('token', res.token)
        this.isActive.set(true)
      }
      return res
    }))
  }
}
