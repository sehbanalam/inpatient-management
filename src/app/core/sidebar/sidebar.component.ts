import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserSessionService, UserRole } from '../services/user-session.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  private userSession = inject(UserSessionService);
  user$ = this.userSession.currentUser$;

  cycleRole(currentRole: UserRole) {
    const roles: UserRole[] = ['Admin', 'Doctor', 'Nurse'];
    const nextIndex = (roles.indexOf(currentRole) + 1) % roles.length;
    this.userSession.switchRole(roles[nextIndex]);
  }
}
