import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { RendezVous } from '../../models/models';

@Component({
  selector: 'app-rendez-vous',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-in">
      <div class="page-header">
        <h1>Gestion des Rendez-vous</h1>
        <p>Accepter, refuser et gérer vos rendez-vous patients</p>
      </div>

      <!-- Filters -->
      <div class="filters card" style="margin-bottom: 20px; padding: 16px;">
        <div class="filter-group">
          <button *ngFor="let f of filters" class="filter-btn"
            [class.active]="activeFilter() === f.value"
            (click)="setFilter(f.value)">
            {{ f.label }}
            <span class="count-badge">{{ getCount(f.value) }}</span>
          </button>
        </div>
        <div class="search-box">
          <span class="material-icons-round">search</span>
          <input type="text" placeholder="Rechercher un patient..." [(ngModel)]="searchTerm" (ngModelChange)="filterRdv()">
        </div>
      </div>

      <!-- RDV Cards -->
      <div class="rdv-list">
        <div *ngFor="let rdv of filteredRdv; let i = index" class="rdv-card card" [style.animation-delay]="(i * 0.06) + 's'">
          <div class="rdv-header">
            <div class="rdv-patient-info">
              <div class="patient-avatar">{{ rdv.patientNom.charAt(0) }}</div>
              <div>
                <div class="patient-name">{{ rdv.patientNom }}</div>
                <div class="rdv-datetime">
                  <span class="material-icons-round">event</span>
                  {{ formatDate(rdv.date) }} à {{ rdv.heure }}
                </div>
              </div>
            </div>
            <span class="badge" [class]="getBadgeClass(rdv.statut)">{{ getStatutLabel(rdv.statut) }}</span>
          </div>

          <div class="rdv-body">
            <div class="rdv-detail">
              <span class="material-icons-round">medical_services</span>
              <span>Type: <strong>{{ rdv.type }}</strong></span>
            </div>
            <div class="rdv-detail">
              <span class="material-icons-round">chat_bubble_outline</span>
              <span>Motif: {{ rdv.motif }}</span>
            </div>
          </div>

          <div class="rdv-actions" *ngIf="rdv.statut === 'en-attente'">
            <button class="btn btn-primary btn-sm" (click)="accepter(rdv)">
              <span class="material-icons-round" style="font-size:16px">check</span>
              Accepter
            </button>
            <button class="btn btn-danger btn-sm" (click)="refuser(rdv)">
              <span class="material-icons-round" style="font-size:16px">close</span>
              Refuser
            </button>
          </div>
          <div class="rdv-actions" *ngIf="rdv.statut === 'confirme'">
            <button class="btn btn-outline btn-sm">
              <span class="material-icons-round" style="font-size:16px">visibility</span>
              Voir le dossier
            </button>
            <button class="btn btn-ghost btn-sm" (click)="refuser(rdv)">Annuler</button>
          </div>
        </div>

        <div *ngIf="filteredRdv.length === 0" class="empty-card card">
          <span class="material-icons-round">event_busy</span>
          <h3>Aucun rendez-vous</h3>
          <p>Aucun rendez-vous dans cette catégorie</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .filters { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
    .filter-group { display: flex; gap: 8px; flex-wrap: wrap; }
    .filter-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 7px 14px;
      border-radius: 20px;
      border: 1.5px solid var(--gray-200);
      background: white;
      color: var(--gray-600);
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s;
      font-family: inherit;
      &.active { background: var(--primary); color: white; border-color: var(--primary); }
      &:hover:not(.active) { border-color: var(--primary); color: var(--primary); }
    }
    .count-badge {
      background: rgba(0,0,0,0.1);
      padding: 0 6px;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 700;
    }
    .active .count-badge { background: rgba(255,255,255,0.25); }
    .search-box {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--gray-50);
      border: 1.5px solid var(--gray-200);
      border-radius: 8px;
      padding: 8px 12px;
      .material-icons-round { font-size: 18px; color: var(--gray-400); }
      input { border: none; background: transparent; font-size: 13px; color: var(--gray-700); width: 200px; }
    }
    .rdv-list { display: flex; flex-direction: column; gap: 14px; }
    .rdv-card { padding: 20px; animation: fadeInUp 0.3s ease both; }
    .rdv-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .rdv-patient-info { display: flex; align-items: center; gap: 12px; }
    .patient-avatar {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-weight: 700;
      flex-shrink: 0;
    }
    .patient-name { font-size: 15px; font-weight: 600; color: var(--gray-800); }
    .rdv-datetime {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: var(--gray-500);
      margin-top: 2px;
      .material-icons-round { font-size: 14px; }
    }
    .rdv-body { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid var(--gray-100); }
    .rdv-detail {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: var(--gray-600);
      .material-icons-round { font-size: 16px; color: var(--gray-400); }
    }
    .rdv-actions { display: flex; gap: 8px; }
    .empty-card { text-align: center; padding: 60px 20px; color: var(--gray-400);
      .material-icons-round { font-size: 56px; display: block; margin-bottom: 12px; }
      h3 { font-size: 18px; color: var(--gray-600); margin-bottom: 6px; }
      p { font-size: 14px; }
    }
  `]
})
export class RendezVousComponent {
  activeFilter = signal('tous');
  searchTerm = '';
  filteredRdv: RendezVous[] = [];

  filters = [
    { label: 'Tous', value: 'tous' },
    { label: 'En attente', value: 'en-attente' },
    { label: 'Confirmés', value: 'confirme' },
    { label: 'Terminés', value: 'termine' },
    { label: 'Refusés', value: 'refuse' },
  ];

  constructor(private dataService: DataService) {
    this.filterRdv();
  }

  setFilter(value: string) {
    this.activeFilter.set(value);
    this.filterRdv();
  }

  filterRdv() {
    let list = this.dataService.rendezVousList;
    if (this.activeFilter() !== 'tous') {
      list = list.filter(r => r.statut === this.activeFilter());
    }
    if (this.searchTerm) {
      list = list.filter(r => r.patientNom.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }
    this.filteredRdv = list;
  }

  getCount(filter: string): number {
    if (filter === 'tous') return this.dataService.rendezVousList.length;
    return this.dataService.rendezVousList.filter(r => r.statut === filter).length;
  }

  accepter(rdv: RendezVous) {
    this.dataService.accepterRdv(rdv.id);
    this.filterRdv();
  }

  refuser(rdv: RendezVous) {
    this.dataService.refuserRdv(rdv.id);
    this.filterRdv();
  }

  getBadgeClass(statut: string): string {
    const m: Record<string, string> = { confirme: 'success', 'en-attente': 'warning', refuse: 'danger', termine: 'neutral' };
    return m[statut] || 'neutral';
  }

  getStatutLabel(statut: string): string {
    const m: Record<string, string> = { confirme: 'Confirmé', 'en-attente': 'En attente', refuse: 'Refusé', termine: 'Terminé' };
    return m[statut] || statut;
  }

  formatDate(date: string): string {
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long' });
  }
}
