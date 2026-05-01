import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { RendezVous } from '../../models/models';

@Component({
  selector: 'app-planning',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="animate-in">
      <!-- Header -->
      <div class="page-header-row">
        <div>
          <h1 class="page-title">Mon Planning</h1>
          <p class="page-sub">Lundi 15 Janvier 2024</p>
        </div>
        <div class="header-stats">
          <div class="stat-pill">
            <span class="material-icons-round">event</span>
            {{ totalRdv }} rendez-vous aujourd'hui
          </div>
          <div class="stat-pill urgent" *ngIf="urgentsCount > 0">
            <span class="material-icons-round">priority_high</span>
            {{ urgentsCount }} urgence(s)
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card" *ngFor="let stat of statsCards; let i = index" [style.animation-delay]="(i * 0.08) + 's'">
          <div class="stat-icon" [class]="stat.color">
            <span class="material-icons-round">{{ stat.icon }}</span>
          </div>
          <div class="stat-body">
            <span class="stat-value">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </div>

      <!-- Planning Content -->
      <div class="planning-grid">
        <!-- Timeline -->
        <div class="card timeline-card">
          <div class="card-header">
            <h3>Planning du Jour</h3>
            <span class="badge info">{{ todayRdv.length }} RDV</span>
          </div>
          <div class="timeline">
            <div *ngFor="let rdv of todayRdv" class="timeline-item" [class]="getStatutClass(rdv.statut)">
              <div class="time-slot">{{ rdv.heure }}</div>
              <div class="timeline-dot"></div>
              <div class="timeline-content">
                <div class="rdv-patient">{{ rdv.patientNom }}</div>
                <div class="rdv-motif">{{ rdv.motif }}</div>
                <div class="rdv-footer">
                  <span class="badge" [class]="getBadgeClass(rdv.statut)">{{ getStatutLabel(rdv.statut) }}</span>
                  <span class="rdv-type">{{ rdv.type }}</span>
                </div>
              </div>
            </div>
            <div *ngIf="todayRdv.length === 0" class="empty-state">
              <span class="material-icons-round">event_available</span>
              <p>Aucun rendez-vous aujourd'hui</p>
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div class="right-col">
          <!-- Quick Actions -->
          <div class="card quick-actions-card">
            <h3 class="card-title-sm">Actions rapides</h3>
            <div class="quick-actions">
              <button class="quick-action" *ngFor="let action of quickActions">
                <span class="material-icons-round">{{ action.icon }}</span>
                <span>{{ action.label }}</span>
              </button>
            </div>
          </div>

          <!-- Upcoming -->
          <div class="card">
            <div class="card-header">
              <h3>Prochains RDV</h3>
            </div>
            <div class="upcoming-list">
              <div *ngFor="let rdv of upcomingRdv" class="upcoming-item">
                <div class="upcoming-date">
                  <span class="up-day">{{ getDay(rdv.date) }}</span>
                  <span class="up-month">{{ getMonth(rdv.date) }}</span>
                </div>
                <div class="upcoming-info">
                  <div class="up-patient">{{ rdv.patientNom }}</div>
                  <div class="up-details">{{ rdv.heure }} · {{ rdv.type }}</div>
                </div>
                <span class="badge" [class]="getBadgeClass(rdv.statut)">{{ getStatutLabel(rdv.statut) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 12px;
    }
    .page-title {
      font-family: 'Poppins', sans-serif;
      font-size: 24px;
      font-weight: 700;
      color: var(--gray-800);
    }
    .page-sub { color: var(--gray-500); font-size: 13px; margin-top: 2px; }
    .header-stats { display: flex; gap: 10px; flex-wrap: wrap; }
    .stat-pill {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--primary-50);
      color: var(--primary);
      padding: 7px 14px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 500;
      .material-icons-round { font-size: 16px; }
      &.urgent { background: #FEF2F2; color: var(--danger); }
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }
    .stat-card {
      background: white;
      border-radius: var(--radius);
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 14px;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--gray-200);
      animation: fadeInUp 0.4s ease both;
    }
    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      .material-icons-round { font-size: 24px; }
      &.blue { background: var(--primary-50); color: var(--primary); }
      &.green { background: #D1FAE5; color: #059669; }
      &.orange { background: #FEF3C7; color: #D97706; }
      &.red { background: #FEE2E2; color: var(--danger); }
    }
    .stat-value {
      font-family: 'Poppins', sans-serif;
      font-size: 26px;
      font-weight: 700;
      color: var(--gray-800);
      display: block;
    }
    .stat-label { font-size: 12px; color: var(--gray-500); display: block; }

    .planning-grid {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 20px;
    }

    .timeline-card { padding: 0; overflow: hidden; }
    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 24px;
      border-bottom: 1px solid var(--gray-100);
      h3 { font-size: 15px; font-weight: 600; color: var(--gray-800); }
    }
    .card-title-sm { font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 14px; }

    .timeline { padding: 16px 24px; display: flex; flex-direction: column; gap: 4px; }
    .timeline-item {
      display: grid;
      grid-template-columns: 60px 20px 1fr;
      align-items: flex-start;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--gray-100);
      &:last-child { border-bottom: none; }
    }
    .time-slot { font-size: 12px; font-weight: 600; color: var(--gray-500); padding-top: 3px; }
    .timeline-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--primary-lighter);
      border: 2px solid var(--primary);
      margin-top: 4px;
      flex-shrink: 0;
    }
    .timeline-item.confirme .timeline-dot { background: #86EFAC; border-color: #059669; }
    .timeline-item.termine .timeline-dot { background: var(--gray-300); border-color: var(--gray-400); }
    .rdv-patient { font-size: 14px; font-weight: 600; color: var(--gray-800); }
    .rdv-motif { font-size: 12px; color: var(--gray-500); margin: 2px 0 6px; }
    .rdv-footer { display: flex; align-items: center; gap: 8px; }
    .rdv-type { font-size: 11px; color: var(--gray-400); }

    .right-col { display: flex; flex-direction: column; gap: 20px; }
    .quick-actions-card { padding: 18px; }
    .quick-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .quick-action {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 14px 8px;
      border-radius: 10px;
      background: var(--gray-50);
      border: 1.5px solid var(--gray-200);
      color: var(--gray-700);
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;
      .material-icons-round { font-size: 22px; color: var(--primary); }
      &:hover { background: var(--primary-50); border-color: var(--primary-100); color: var(--primary); }
    }

    .upcoming-list { display: flex; flex-direction: column; }
    .upcoming-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--gray-100);
      &:last-child { border-bottom: none; }
    }
    .upcoming-date {
      width: 40px;
      height: 44px;
      background: var(--primary-50);
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .up-day { font-size: 16px; font-weight: 700; color: var(--primary); line-height: 1; }
    .up-month { font-size: 9px; text-transform: uppercase; color: var(--primary-light); font-weight: 600; }
    .upcoming-info { flex: 1; }
    .up-patient { font-size: 13px; font-weight: 600; color: var(--gray-800); }
    .up-details { font-size: 11px; color: var(--gray-500); }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: var(--gray-400);
      .material-icons-round { font-size: 48px; display: block; margin-bottom: 8px; }
      p { font-size: 14px; }
    }

    @media (max-width: 1200px) {
      .planning-grid { grid-template-columns: 1fr; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class PlanningComponent {
  todayRdv: RendezVous[] = [];
  upcomingRdv: RendezVous[] = [];
  totalRdv = 0;
  urgentsCount = 0;

  statsCards = [
    { icon: 'event', value: '7', label: 'RDV Aujourd\'hui', color: 'blue' },
    { icon: 'check_circle', value: '3', label: 'Confirmés', color: 'green' },
    { icon: 'schedule', value: '3', label: 'En attente', color: 'orange' },
    { icon: 'priority_high', value: '1', label: 'Urgences', color: 'red' },
  ];

  quickActions = [
    { icon: 'event_available', label: 'Nouveau RDV' },
    { icon: 'person_add', label: 'Nouveau Patient' },
    { icon: 'assignment', label: 'Ordonnance' },
    { icon: 'science', label: 'Prescrire Analyse' },
  ];

  constructor(private dataService: DataService) {
    this.todayRdv = this.dataService.rendezVousList.filter(r => r.date === '2024-01-15');
    this.upcomingRdv = this.dataService.rendezVousList.filter(r => r.date > '2024-01-15').slice(0, 4);
    this.totalRdv = this.todayRdv.length;
    this.urgentsCount = this.dataService.rendezVousList.filter(r => r.type === 'Urgence').length;
  }

  getStatutClass(statut: string): string { return statut; }

  getBadgeClass(statut: string): string {
    const map: Record<string, string> = {
      'confirme': 'success', 'en-attente': 'warning',
      'refuse': 'danger', 'termine': 'neutral'
    };
    return map[statut] || 'neutral';
  }

  getStatutLabel(statut: string): string {
    const map: Record<string, string> = {
      'confirme': 'Confirmé', 'en-attente': 'En attente',
      'refuse': 'Refusé', 'termine': 'Terminé'
    };
    return map[statut] || statut;
  }

  getDay(date: string): string { return date.split('-')[2]; }
  getMonth(date: string): string {
    const months = ['', 'Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    return months[parseInt(date.split('-')[1])];
  }
}
