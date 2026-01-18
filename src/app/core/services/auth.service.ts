import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  username: string;
  role: 'admin' | 'nurse' | 'doctor';
  displayName: string;
}

interface Credentials {
  username: string;
  password: string;
  role: 'admin' | 'nurse' | 'doctor';
  displayName: string;
}

const VALID_CREDENTIALS: Credentials[] = [
  {
    username: 'admin',
    password: 'admin',
    role: 'admin',
    displayName: 'Administrator',
  },
  {
    username: 'nurse',
    password: 'nurse',
    role: 'nurse',
    displayName: 'Head Nurse',
  },
  {
    username: 'doctor',
    password: 'doctor',
    role: 'doctor',
    displayName: 'Dr. Smith',
  },
];

const STORAGE_KEY = 'inpatient_auth_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSignal = signal<User | null>(null);

  currentUser = this.currentUserSignal.asReadonly();
  isLoggedIn = computed(() => this.currentUserSignal() !== null);

  constructor(private router: Router) {
    this.loadUserFromStorage();
  }

  /**
   * Attempt to login with provided credentials
   * @returns true if login successful, false otherwise
   */
  login(username: string, password: string): boolean {
    const matchedUser = VALID_CREDENTIALS.find(
      (cred) => cred.username === username && cred.password === password,
    );

    if (matchedUser) {
      const user: User = {
        username: matchedUser.username,
        role: matchedUser.role,
        displayName: matchedUser.displayName,
      };
      this.currentUserSignal.set(user);
      this.saveUserToStorage(user);
      return true;
    }

    return false;
  }

  /**
   * Logout the current user and redirect to login
   */
  logout(): void {
    this.currentUserSignal.set(null);
    this.removeUserFromStorage();
    this.router.navigate(['/login']);
  }

  /**
   * Check if user is authenticated (for guards)
   */
  isAuthenticated(): boolean {
    return this.currentUserSignal() !== null;
  }

  /**
   * Get current user role
   */
  getUserRole(): string | null {
    return this.currentUserSignal()?.role ?? null;
  }

  private loadUserFromStorage(): void {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEY);
      if (storedUser) {
        const user: User = JSON.parse(storedUser);
        this.currentUserSignal.set(user);
      }
    } catch {
      this.removeUserFromStorage();
    }
  }

  private saveUserToStorage(user: User): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }

  private removeUserFromStorage(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}
