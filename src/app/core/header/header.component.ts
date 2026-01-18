import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SidebarModule } from 'primeng/sidebar';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    SidebarModule,
    ButtonModule,
    MenuModule,
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  private authService = inject(AuthService);
  private notifService = inject(NotificationService);

  currentUser = this.authService.currentUser;
  isLoggedIn = this.authService.isLoggedIn;
  alerts = this.notifService.getAlerts();
  showNotifications = false;
  showUserMenu = false;

  userMenuItems: MenuItem[] = [
    {
      label: 'Profile',
      icon: 'pi pi-user',
      command: () => this.onProfileClick(),
    },
    {
      label: 'Settings',
      icon: 'pi pi-cog',
      command: () => this.onSettingsClick(),
    },
    { separator: true },
    {
      label: 'Logout',
      icon: 'pi pi-sign-out',
      command: () => this.onLogout(),
    },
  ];

  onProfileClick(): void {
    // Future: Navigate to profile page
    console.log('Profile clicked');
  }

  onSettingsClick(): void {
    // Future: Navigate to settings page
    console.log('Settings clicked');
  }

  onLogout(): void {
    this.authService.logout();
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }

  getRoleIcon(): string {
    const role = this.currentUser()?.role;
    switch (role) {
      case 'admin':
        return 'pi pi-shield';
      case 'doctor':
        return 'pi pi-heart';
      case 'nurse':
        return 'pi pi-users';
      default:
        return 'pi pi-user';
    }
  }

  getRoleBadgeClass(): string {
    const role = this.currentUser()?.role;
    return `role-badge role-${role}`;
  }
}
