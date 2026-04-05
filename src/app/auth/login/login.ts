import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NgStyle } from "../../../../node_modules/@angular/common/types/_common_module-chunk";
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  fb = inject(FormBuilder)
  authService = inject(AuthService)
  router = inject(Router)
  loginForm = this.fb.group({
    email: ['', [Validators.email, Validators.required]],
    password: ['', [Validators.required]]
  })


  login() {
    console.log(this.loginForm.value)
    this.authService.login().subscribe({
      next: (res) => {
        console.log(res)
        this.router.navigate(['/home'])
      }
    })
    
  }
}
