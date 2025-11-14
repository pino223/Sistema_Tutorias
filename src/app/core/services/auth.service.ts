import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private router: Router) {}

  // Usuarios simulados con roles
  private fakeUsers = [
    { credential: 'tutor', password: '1234', role: 'tutor' },
    { credential: 'estudiante', password: '1234', role: 'estudiante' }
  ];

  loginSimulado(credential: string, password: string): boolean {
    const user = this.fakeUsers.find(
      u => u.credential === credential && u.password === password
    );

    if (user) {
      localStorage.setItem('role', user.role);
      return true;
    }

    return false;
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  logoutSimulado() {
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }
}