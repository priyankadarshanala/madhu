import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  login() {
    const user = this.authService.validateUser(this.email, this.password);

    if (user) {
      this.authService.login(user);
      
      // Role-based navigation
      if (user.role === 'applicant') {
        this.router.navigate(['/applicant-dashboard']);
      } else if (user.role === 'client') {
        this.router.navigate(['/client-dashboard']);
      }
    } else {
      alert('Invalid credentials');
    }
  }
}
