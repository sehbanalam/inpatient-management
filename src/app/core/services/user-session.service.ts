import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type UserRole = 'Admin' | 'Doctor' | 'Nurse';

export interface UserProfile {
  name: string;
  role: UserRole;
  avatar: string;
  specialty?: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserSessionService {
  private readonly ROLES: UserProfile[] = [
    {
      name: 'Dr. Vikram Smith',
      role: 'Doctor',
      specialty: 'Senior Surgeon',
      avatar:
        'https://ui-avatars.com/api/?name=Vikram+Smith&background=0ea5e9&color=fff',
    },
    {
      name: 'Nurse Sarah Jones',
      role: 'Nurse',
      specialty: 'Head Nurse - ICU',
      avatar:
        'https://ui-avatars.com/api/?name=Sarah+Jones&background=f43f5e&color=fff',
    },
    {
      name: 'Admin User',
      role: 'Admin',
      specialty: 'System Administrator',
      avatar:
        'https://ui-avatars.com/api/?name=Admin+User&background=64748b&color=fff',
    },
  ];

  private _currentUser = new BehaviorSubject<UserProfile>(this.ROLES[0]);
  currentUser$ = this._currentUser.asObservable();

  constructor() {}

  switchRole(role: UserRole) {
    const user = this.ROLES.find((u) => u.role === role);
    if (user) {
      this._currentUser.next(user);
    }
  }

  getCurrentUser(): UserProfile {
    return this._currentUser.value;
  }
}
