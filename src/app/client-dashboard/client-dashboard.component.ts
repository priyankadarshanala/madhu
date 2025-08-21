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
  selector: 'app-client-dashboard',
  templateUrl: './client-dashboard.component.html',
  styleUrls: ['./client-dashboard.component.scss']
})
export class ClientDashboardComponent implements OnInit {
  submissions: Submission[] = [];
  statusOptions = ['Shortlisted', 'Rejected', 'Hold'];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'client') {
      this.router.navigate(['/login']);
      return;
    }
    
    this.loadSubmissions();
  }

  loadSubmissions(): void {
    const storedSubmissions = localStorage.getItem('submissions');
    if (storedSubmissions) {
      this.submissions = JSON.parse(storedSubmissions);
    }
  }

  updateStatus(submission: Submission, event: any): void {
    const newStatus = event.target.value;
    submission.status = newStatus as 'Pending' | 'Shortlisted' | 'Rejected' | 'Hold';
    this.saveSubmissions();
  }

  private saveSubmissions(): void {
    localStorage.setItem('submissions', JSON.stringify(this.submissions));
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

  getScoreClass(score: number): string {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
} 