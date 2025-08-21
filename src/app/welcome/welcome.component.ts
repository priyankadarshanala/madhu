import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.scss']
})
export class WelcomeComponent implements OnInit {

  @ViewChild('name') nameKey!: ElementRef;
  userRole: 'applicant' | 'client' | null = null;
  userName: string = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.userRole = currentUser.role;
    this.userName = currentUser.name || 'User';

    // Redirect users to their appropriate dashboards
    if (this.userRole === 'applicant') {
      this.router.navigate(['/applicant-dashboard']);
    } else if (this.userRole === 'client') {
      this.router.navigate(['/client-dashboard']);
    }
  }

  startQuiz() {
    if (this.nameKey && this.nameKey.nativeElement.value) {
      localStorage.setItem("name", this.nameKey.nativeElement.value);
    }
  }
}
