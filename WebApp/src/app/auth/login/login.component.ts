import { RouterLink } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  email = '';
  password = '';
  showPassword = false;
  rememberMe = true;
  errorMessage = '';

  onLogin(): void {
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    console.log('Login form submitted', {
      email: this.email,
      rememberMe: this.rememberMe
    });

    // API authentication will be connected later.
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

}
