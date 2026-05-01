import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Patient } from '../../models/models';

@Component({
  selector: 'app-dossier-patient',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-in">
      <div class="page-header-row" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:24px;">
        <div class="page-header" style="margin-bottom:0">
          <h1>Dossiers Patients</h1>
          <p>{{ patients.length }} patients enregistrés</p>
        </div>
        <button class="btn btn-primary" (click)="showAddModal.set(true)">
          <span class="material-icons-round" style="font-size:18px">person_add</span>
          Nouveau Patient
        </button>
      </div>

      <!-- Search -->
      <div class="card" style="padding:14px 20px; margin-bottom:20px;">
        <div style="display:flex; gap:12px; align-items:center;">
          <div class="search-box" style="flex:1">
            <span class="material-icons-round">search</span>
            <input type="text" placeholder="Rechercher par nom, prénom..." [(ngModel)]="searchTerm" (ngModelChange)="filterPatients()">
          </div>
        </div>
      </div>

      <div class="content-grid">
        <!-- Patient List -->
        <div class="patients-list">
          <div *ngFor="let p of filteredPatients" class="patient-card card"
            [class.selected]="selectedPatient()?.id === p.id"
            (click)="selectPatient(p)">
            <div class="patient-avatar-lg">{{ p.prenom.charAt(0) }}{{ p.nom.charAt(0) }}</div>
            <div class="patient-basic">
              <div class="p-name">{{ p.prenom }} {{ p.nom }}</div>
              <div class="p-meta">{{ getAge(p.dateNaissance) }} ans · {{ p.groupeSanguin }}</div>
              <div class="p-tel">
                <span class="material-icons-round" style="font-size:13px">phone</span>
                {{ p.telephone }}
              </div>
            </div>
            <div class="p-tags">
              <span *ngFor="let a of p.antecedents.slice(0,1)" class="badge warning">{{ a }}</span>
              <span *ngFor="let al of p.allergies.slice(0,1)" class="badge danger">{{ al }}</span>
            </div>
          </div>
        </div>

        <!-- Patient Detail -->
        <div class="patient-detail card" *ngIf="selectedPatient()">
          <div class="detail-header">
            <div class="detail-avatar">{{ selectedPatient()!.prenom.charAt(0) }}{{ selectedPatient()!.nom.charAt(0) }}</div>
            <div>
              <h2>{{ selectedPatient()!.prenom }} {{ selectedPatient()!.nom }}</h2>
              <p>{{ getAge(selectedPatient()!.dateNaissance) }} ans · Né(e) le {{ formatDate(selectedPatient()!.dateNaissance) }}</p>
            </div>
          </div>

          <div class="detail-sections">
            <!-- Coordonnées -->
            <div class="detail-section">
              <h4 class="section-title">
                <span class="material-icons-round">contact_phone</span>
                Coordonnées
              </h4>
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">Téléphone</span>
                  <span class="info-value">{{ selectedPatient()!.telephone }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Email</span>
                  <span class="info-value">{{ selectedPatient()!.email }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Adresse</span>
                  <span class="info-value">{{ selectedPatient()!.adresse }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">N° Sécurité Sociale</span>
                  <span class="info-value">{{ selectedPatient()!.numeroSecu }}</span>
                </div>
              </div>
            </div>

            <!-- Médical -->
            <div class="detail-section">
              <h4 class="section-title">
                <span class="material-icons-round">medical_information</span>
                Informations médicales
              </h4>
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">Groupe sanguin</span>
                  <span class="blood-badge">{{ selectedPatient()!.groupeSanguin }}</span>
                </div>
              </div>
              <div class="tags-section" *ngIf="selectedPatient()!.allergies.length > 0">
                <span class="info-label">Allergies</span>
                <div class="tags-row">
                  <span *ngFor="let a of selectedPatient()!.allergies" class="badge danger">⚠ {{ a }}</span>
                </div>
              </div>
              <div class="tags-section" *ngIf="selectedPatient()!.antecedents.length > 0">
                <span class="info-label">Antécédents</span>
                <div class="tags-row">
                  <span *ngFor="let a of selectedPatient()!.antecedents" class="badge warning">{{ a }}</span>
                </div>
              </div>
            </div>

            <!-- Actions -->
            <div class="detail-actions">
              <button class="btn btn-primary btn-sm">
                <span class="material-icons-round" style="font-size:16px">medical_services</span>
                Nouvelle consultation
              </button>
              <button class="btn btn-outline btn-sm">
                <span class="material-icons-round" style="font-size:16px">science</span>
                Prescrire une analyse
              </button>
              <button class="btn btn-outline btn-sm">
                <span class="material-icons-round" style="font-size:16px">assignment</span>
                Ordonnance
              </button>
            </div>
          </div>
        </div>

        <div class="empty-detail card" *ngIf="!selectedPatient()">
          <span class="material-icons-round">folder_shared</span>
          <h3>Sélectionner un patient</h3>
          <p>Cliquez sur un patient pour voir son dossier complet</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .content-grid { display: grid; grid-template-columns: 340px 1fr; gap: 20px; }
    .patients-list { display: flex; flex-direction: column; gap: 10px; max-height: 70vh; overflow-y: auto; }
    .patient-card {
      padding: 14px 16px;
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: all 0.2s;
      &:hover { border-color: var(--primary-100); background: var(--primary-50); }
      &.selected { border-color: var(--primary); background: var(--primary-50); box-shadow: 0 0 0 3px rgba(21,101,192,0.1); }
    }
    .patient-avatar-lg {
      width: 44px; height: 44px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary) 0%, var(--accent-light) 100%);
      color: white; display: flex; align-items: center; justify-content: center;
      font-size: 15px; font-weight: 700; flex-shrink: 0;
    }
    .patient-basic { flex: 1; min-width: 0; }
    .p-name { font-size: 14px; font-weight: 600; color: var(--gray-800); }
    .p-meta { font-size: 12px; color: var(--gray-500); margin: 2px 0; }
    .p-tel { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--gray-400); .material-icons-round { font-size: 13px; } }
    .p-tags { display: flex; flex-direction: column; gap: 3px; flex-shrink: 0; }

    .patient-detail { padding: 0; overflow: hidden; }
    .detail-header {
      display: flex; align-items: center; gap: 16px;
      padding: 24px; background: linear-gradient(135deg, var(--primary-50) 0%, white 100%);
      border-bottom: 1px solid var(--gray-100);
    }
    .detail-avatar {
      width: 64px; height: 64px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
      color: white; display: flex; align-items: center; justify-content: center;
      font-size: 22px; font-weight: 700; flex-shrink: 0;
    }
    .detail-header h2 { font-size: 20px; font-weight: 700; color: var(--gray-800); }
    .detail-header p { font-size: 13px; color: var(--gray-500); }
    .detail-sections { padding: 20px 24px; display: flex; flex-direction: column; gap: 20px; }
    .detail-section {}
    .section-title {
      display: flex; align-items: center; gap: 8px;
      font-size: 13px; font-weight: 600; color: var(--primary);
      text-transform: uppercase; letter-spacing: 0.5px;
      margin-bottom: 12px;
      .material-icons-round { font-size: 18px; }
    }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .info-item { display: flex; flex-direction: column; gap: 3px; }
    .info-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--gray-400); font-weight: 600; }
    .info-value { font-size: 13px; color: var(--gray-700); font-weight: 500; }
    .blood-badge {
      display: inline-block; background: #FEE2E2; color: #DC2626;
      padding: 2px 10px; border-radius: 20px; font-size: 13px; font-weight: 700;
    }
    .tags-section { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
    .tags-row { display: flex; flex-wrap: wrap; gap: 6px; }
    .detail-actions { display: flex; gap: 10px; flex-wrap: wrap; padding-top: 12px; border-top: 1px solid var(--gray-100); }
    .empty-detail { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 80px 20px; text-align: center; color: var(--gray-400);
      .material-icons-round { font-size: 56px; margin-bottom: 16px; }
      h3 { font-size: 18px; color: var(--gray-600); margin-bottom: 6px; }
      p { font-size: 14px; }
    }
    .search-box {
      display: flex; align-items: center; gap: 8px;
      background: var(--gray-50); border: 1.5px solid var(--gray-200);
      border-radius: 8px; padding: 8px 12px;
      .material-icons-round { font-size: 18px; color: var(--gray-400); }
      input { border: none; background: transparent; font-size: 13px; color: var(--gray-700); width: 100%; }
    }
    @media (max-width: 900px) { .content-grid { grid-template-columns: 1fr; } }
  `]
})
export class DossierPatientComponent {
  patients: Patient[] = [];
  filteredPatients: Patient[] = [];
  selectedPatient = signal<Patient | null>(null);
  searchTerm = '';
  showAddModal = signal(false);

  constructor(private dataService: DataService) {
    this.patients = this.dataService.patients;
    this.filteredPatients = [...this.patients];
  }

  selectPatient(p: Patient) { this.selectedPatient.set(p); }

  filterPatients() {
    if (!this.searchTerm) { this.filteredPatients = [...this.patients]; return; }
    const s = this.searchTerm.toLowerCase();
    this.filteredPatients = this.patients.filter(p =>
      p.nom.toLowerCase().includes(s) || p.prenom.toLowerCase().includes(s)
    );
  }

  getAge(dob: string): number {
    const today = new Date();
    const birth = new Date(dob);
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;
    return age;
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  }
}
