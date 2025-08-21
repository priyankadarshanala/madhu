import { Injectable } from '@angular/core';

export interface User {
  email: string;
  password: string;
  role: 'applicant' | 'client';
  name?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInKey = 'isLoggedIn';
  private currentUserKey = 'currentUser';

  login(user: User): void {
    localStorage.setItem(this.isLoggedInKey, 'true');
    localStorage.setItem(this.currentUserKey, JSON.stringify(user));
  }

  logout(): void {
    localStorage.removeItem(this.isLoggedInKey);
    localStorage.removeItem(this.currentUserKey);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem(this.isLoggedInKey) === 'true';
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(this.currentUserKey);
    return userStr ? JSON.parse(userStr) : null;
  }

  getUserRole(): 'applicant' | 'client' | null {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  }

  registerUser(user: User): boolean {
    const users = this.getUsers();
    
    // Check if email already exists
    if (users.find(u => u.email === user.email)) {
      return false;
    }
    
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  getUsers(): User[] {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  validateUser(email: string, password: string): User | null {
    const users = this.getUsers();
    return users.find(u => u.email === email && u.password === password) || null;
  }
}
