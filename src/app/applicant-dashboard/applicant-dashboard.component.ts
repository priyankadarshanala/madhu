import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

interface Submission {
  email: string;
  name: string;
  answers: any[];
  score: number;
  date: string;
  status: 'Pending' | 'Shortlisted' | 'Rejected' | 'Hold';
}

@Component({
  selector: 'app-applicant-dashboard',
  templateUrl: './applicant-dashboard.component.html',
  styleUrls: ['./applicant-dashboard.component.scss']
})
export class ApplicantDashboardComponent implements OnInit {
  currentUser: any = null;
  userSubmission: Submission | null = null;
  hasSubmitted = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser || this.currentUser.role !== 'applicant') {
      this.router.navigate(['/login']);
      return;
    }
    
    this.loadUserSubmission();
  }

  loadUserSubmission(): void {
    const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
    this.userSubmission = submissions.find((sub: Submission) => 
      sub.email === this.currentUser.email
    ) || null;
    this.hasSubmitted = !!this.userSubmission;
  }

  startAssessment(): void {
    this.router.navigate(['/question']);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Shortlisted':
        return 'badge bg-success';
      case 'Rejected':
        return 'badge bg-danger';
      case 'Hold':
        return 'badge bg-warning text-dark';
      default:
        return 'badge bg-secondary';
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
} 