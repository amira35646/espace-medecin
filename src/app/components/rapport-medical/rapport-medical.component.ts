import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { RapportMedical } from '../../models/models';

@Component({
  selector: 'app-rapport-medical',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-in">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:24px;">
        <div class="page-header" style="margin-bottom:0">
          <h1>Rapports Médicaux</h1>
          <p>Génération et gestion des rapports médicaux patients</p>
        </div>
        <button class="btn btn-primary" (click)="showModal.set(true)">
          <span class="material-icons-round" style="font-size:18px">add</span>
          Nouveau rapport
        </button>
      </div>

      <div class="rapports-grid">
        <div *ngFor="let r of rapports; let i = index" class="rapport-card card" [style.animation-delay]="(i * 0.08) + 's'">
          <div class="rapport-icon">
            <span class="material-icons-round">description</span>
          </div>
          <div class="rapport-body">
            <div class="rapport-title">{{ r.titre }}</div>
            <div class="rapport-patient">
              <span class="material-icons-round" style="font-size:14px">person</span>
              {{ r.patientNom }}
            </div>
            <div class="rapport-meta">
              <span class="badge neutral">{{ r.type }}</span>
              <span class="rapport-date">{{ formatDate(r.date) }}</span>
            </div>
          </div>
          <div class="rapport-actions">
            <button class="icon-btn" title="Voir">
              <span class="material-icons-round">visibility</span>
            </button>
            <button class="icon-btn" title="Télécharger PDF">
              <span class="material-icons-round">download</span>
            </button>
            <button class="icon-btn" title="Imprimer">
              <span class="material-icons-round">print</span>
            </button>
          </div>
        </div>

        <div *ngIf="rapports.length === 0" class="empty-card card" style="grid-column: 1/-1;">
          <span class="material-icons-round">description</span>
          <h3>Aucun rapport</h3>
          <p>Créez votre premier rapport médical</p>
        </div>
      </div>

      <!-- Modal -->
      <div class="modal-overlay" *ngIf="showModal()" (click)="showModal.set(false)">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Nouveau Rapport Médical</h2>
            <button class="close-btn" (click)="showModal.set(false)">×</button>
          </div>
          <div class="form-group">
            <label>Patient *</label>
            <select [(ngModel)]="form.patientId">
              <option value="">Sélectionner un patient</option>
              <option *ngFor="let p of patients" [value]="p.id">{{ p.prenom }} {{ p.nom }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Titre du rapport *</label>
            <input type="text" [(ngModel)]="form.titre" placeholder="Ex: Rapport de suivi, Bilan annuel...">
          </div>
          <div class="form-group">
            <label>Type de rapport</label>
            <select [(ngModel)]="form.type">
              <option value="Suivi">Suivi</option>
              <option value="Bilan">Bilan</option>
              <option value="Urgence">Urgence</option>
              <option value="Spécialisé">Spécialisé</option>
              <option value="Attestation">Attestation médicale</option>
            </select>
          </div>
          <div class="form-group">
            <label>Contenu du rapport *</label>
            <textarea [(ngModel)]="form.contenu" placeholder="Rédigez le contenu du rapport médical..." style="min-height:140px"></textarea>
          </div>
          <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:8px;">
            <button class="btn btn-ghost" (click)="showModal.set(false)">Annuler</button>
            <button class="btn btn-outline btn-sm" (click)="genererPdf()">
              <span class="material-icons-round" style="font-size:16px">picture_as_pdf</span>
              Générer PDF
            </button>
            <button class="btn btn-primary" (click)="sauvegarder()">
              <span class="material-icons-round" style="font-size:16px">save</span>
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .rapports-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
    .rapport-card {
      display: flex; align-items: flex-start; gap: 14px; padding: 20px;
      animation: fadeInUp 0.35s ease both; transition: all 0.2s;
      &:hover { border-color: var(--primary-100); box-shadow: var(--shadow-md); transform: translateY(-2px); }
    }
    .rapport-icon {
      width: 44px; height: 44px; background: var(--primary-50); border-radius: 10px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
      .material-icons-round { font-size: 22px; color: var(--primary); }
    }
    .rapport-body { flex: 1; }
    .rapport-title { font-size: 14px; font-weight: 600; color: var(--gray-800); margin-bottom: 4px; }
    .rapport-patient {
      display: flex; align-items: center; gap: 4px; font-size: 12px;
      color: var(--gray-500); margin-bottom: 8px;
    }
    .rapport-meta { display: flex; align-items: center; gap: 10px; }
    .rapport-date { font-size: 11px; color: var(--gray-400); }
    .rapport-actions { display: flex; gap: 4px; flex-shrink: 0; }
    .icon-btn {
      width: 30px; height: 30px; border-radius: 6px; background: var(--gray-100);
      border: none; cursor: pointer; color: var(--gray-500); display: flex; align-items: center; justify-content: center;
      &:hover { background: var(--primary-50); color: var(--primary); }
      .material-icons-round { font-size: 16px; }
    }
    .empty-card {
      text-align: center; padding: 60px 20px; color: var(--gray-400);
      .material-icons-round { font-size: 56px; display: block; margin-bottom: 12px; }
      h3 { font-size: 18px; color: var(--gray-600); margin-bottom: 6px; }
      p { font-size: 14px; }
    }
  `]
})
export class RapportMedicalComponent {
  rapports: RapportMedical[] = [];
  patients = this.dataService.patients;
  showModal = signal(false);
  form = { patientId: '', titre: '', type: 'Suivi', contenu: '' };

  constructor(private dataService: DataService) {
    this.rapports = [...this.dataService.rapports];
  }

  sauvegarder() {
    if (!this.form.patientId || !this.form.titre) return;
    const p = this.patients.find(p => p.id === +this.form.patientId);
    const r: RapportMedical = {
      id: Date.now(), patientId: +this.form.patientId,
      patientNom: p ? `${p.prenom} ${p.nom}` : '',
      date: new Date().toISOString().split('T')[0],
      titre: this.form.titre, contenu: this.form.contenu, type: this.form.type
    };
    this.dataService.rapports.unshift(r);
    this.rapports = [...this.dataService.rapports];
    this.showModal.set(false);
    this.form = { patientId: '', titre: '', type: 'Suivi', contenu: '' };
  }

  genererPdf() { alert('Génération PDF en cours...'); }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  }
}
