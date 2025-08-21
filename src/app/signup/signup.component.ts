import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent {
  email = '';
  password = '';
  confirmPassword = '';
  name = '';
  role: 'applicant' | 'client' = 'applicant';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  signup() {
    if (this.password !== this.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!this.name.trim()) {
      alert("Please enter your name!");
      return;
    }

    const user: User = {
      email: this.email,
      password: this.password,
      role: this.role,
      name: this.name
    };

    const success = this.authService.registerUser(user);
    
    if (success) {
      alert("Signup successful! Please login.");
      this.router.navigate(['/login']);
    } else {
      alert("User with this email already exists.");
    }
  }
}
