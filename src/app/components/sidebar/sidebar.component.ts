import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <aside class="sidebar" [class.collapsed]="collapsed()">
      <!-- Logo Header -->
      <div class="sidebar-header">
        <div class="logo-area" *ngIf="!collapsed()">
          <div class="logo-icon">
            <span class="material-icons-round">local_hospital</span>
          </div>
          <div class="logo-text">
            <span class="logo-title">MédiSpace</span>
            <span class="logo-sub">Espace Médecin</span>
          </div>
        </div>
        <div class="logo-icon" *ngIf="collapsed()">
          <span class="material-icons-round">local_hospital</span>
        </div>
        <button class="toggle-btn" (click)="toggleCollapse()">
          <span class="material-icons-round">{{ collapsed() ? 'chevron_right' : 'chevron_left' }}</span>
        </button>
      </div>

      <!-- Doctor Profile Card -->
      <div class="doctor-card" *ngIf="!collapsed()">
        <div class="doctor-avatar">
          <span class="material-icons-round">person</span>
        </div>
        <div class="doctor-info">
          <span class="doctor-name">{{ dataService.getMedecinName() }}</span>
          <span class="doctor-spec">{{ dataService.medecin.specialite }}</span>
        </div>
        <div class="online-dot"></div>
      </div>
      <div class="doctor-avatar-sm" *ngIf="collapsed()">
        <span class="material-icons-round">person</span>
        <div class="online-dot"></div>
      </div>

      <!-- Navigation -->
      <nav class="sidebar-nav">
        <div class="nav-section-label" *ngIf="!collapsed()">Navigation</div>

        <a *ngFor="let item of navItems"
           [routerLink]="item.route"
           routerLinkActive="active"
           class="nav-item"
           [class.collapsed]="collapsed()"
           [title]="collapsed() ? item.label : ''">
          <span class="material-icons-round nav-icon">{{ item.icon }}</span>
          <span class="nav-label" *ngIf="!collapsed()">{{ item.label }}</span>
          <span class="nav-badge" *ngIf="item.badge && !collapsed()">{{ item.badge }}</span>
          <span class="nav-badge-dot" *ngIf="item.badge && collapsed()"></span>
        </a>
      </nav>

      <!-- Bottom Section -->
      <div class="sidebar-bottom">
        <a routerLink="/profil" routerLinkActive="active" class="nav-item" [class.collapsed]="collapsed()">
          <span class="material-icons-round nav-icon">manage_accounts</span>
          <span class="nav-label" *ngIf="!collapsed()">Mon profil</span>
        </a>
        <button class="nav-item logout-btn" [class.collapsed]="collapsed()">
          <span class="material-icons-round nav-icon">logout</span>
          <span class="nav-label" *ngIf="!collapsed()">Déconnexion</span>
        </button>
      </div>
    </aside>
  `,
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  collapsed = signal(false);

  navItems: NavItem[] = [
    { label: 'Mon Planning', icon: 'calendar_today', route: '/planning' },
    { label: 'Rendez-vous', icon: 'event', route: '/rendez-vous', badge: 3 },
    { label: 'Dossiers Patients', icon: 'folder_shared', route: '/dossier-patient' },
    { label: 'Consultations', icon: 'medical_services', route: '/consultation' },
    { label: 'Résultats Analyses', icon: 'biotech', route: '/analyses', badge: 2 },
    { label: 'Rapports Médicaux', icon: 'description', route: '/rapport' },
  ];

  constructor(public dataService: DataService) {}

  toggleCollapse() {
    this.collapsed.update(v => !v);
  }
}
