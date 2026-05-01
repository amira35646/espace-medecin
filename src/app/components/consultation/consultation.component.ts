import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Consultation } from '../../models/models';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-in">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:24px;">
        <div class="page-header" style="margin-bottom:0">
          <h1>Consultations</h1>
          <p>Enregistrer diagnostics, observations et prescriptions</p>
        </div>
        <button class="btn btn-primary" (click)="openModal()">
          <span class="material-icons-round" style="font-size:18px">add</span>
          Nouvelle consultation
        </button>
      </div>

      <!-- Consultations List -->
      <div class="consultation-list">
        <div *ngFor="let c of consultations; let i = index" class="consult-card card" [style.animation-delay]="(i * 0.08) + 's'">
          <div class="consult-header">
            <div class="ch-left">
              <div class="patient-avatar-sm">{{ c.patientNom.charAt(0) }}</div>
              <div>
                <div class="c-patient">{{ c.patientNom }}</div>
                <div class="c-date">{{ formatDate(c.date) }}</div>
              </div>
            </div>
            <button class="expand-btn" (click)="toggleExpand(c.id)">
              <span class="material-icons-round">{{ expanded() === c.id ? 'expand_less' : 'expand_more' }}</span>
            </button>
          </div>

          <div class="consult-body">
            <div class="diag-badge">
              <span class="material-icons-round">diagnosis</span>
              {{ c.diagnostic }}
            </div>
            <p class="observation-preview">{{ c.observations }}</p>
          </div>

          <div class="consult-detail" *ngIf="expanded() === c.id">
            <div class="detail-row" *ngIf="c.prescription">
              <h5><span class="material-icons-round">medication</span> Prescription</h5>
              <p>{{ c.prescription }}</p>
            </div>
            <div class="detail-row" *ngIf="c.analyses && c.analyses.length">
              <h5><span class="material-icons-round">science</span> Analyses prescrites</h5>
              <div class="tags-row">
                <span *ngFor="let a of c.analyses" class="badge info">{{ a }}</span>
              </div>
            </div>
            <div class="detail-row" *ngIf="c.commentaireMedical">
              <h5><span class="material-icons-round">comment</span> Commentaire médical</h5>
              <p class="comment-text">{{ c.commentaireMedical }}</p>
            </div>
          </div>

          <div class="consult-footer">
            <div class="tags-row">
              <span *ngIf="c.prescription" class="badge success">Traitement prescrit</span>
              <span *ngIf="c.analyses?.length" class="badge info">{{ c.analyses!.length }} analyse(s)</span>
              <span *ngIf="c.commentaireMedical" class="badge neutral">Commentaire</span>
            </div>
            <button class="btn btn-ghost btn-sm" (click)="toggleExpand(c.id)">
              {{ expanded() === c.id ? 'Réduire' : 'Voir détail' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <div class="modal-overlay" *ngIf="showModal()" (click)="closeModal()">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Nouvelle Consultation</h2>
            <button class="close-btn" (click)="closeModal()">×</button>
          </div>

          <div class="form-group">
            <label>Patient *</label>
            <select [(ngModel)]="form.patientId">
              <option value="">Sélectionner un patient</option>
              <option *ngFor="let p of patients" [value]="p.id">{{ p.prenom }} {{ p.nom }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Diagnostic *</label>
            <input type="text" [(ngModel)]="form.diagnostic" placeholder="Ex: Hypertension artérielle">
          </div>
          <div class="form-group">
            <label>Observations cliniques</label>
            <textarea [(ngModel)]="form.observations" placeholder="Observations, symptômes, examen clinique..."></textarea>
          </div>
          <div class="form-group">
            <label>Prescription / Traitement</label>
            <textarea [(ngModel)]="form.prescription" placeholder="Médicaments, posologie..."></textarea>
          </div>
          <div class="form-group">
            <label>Analyses à prescrire</label>
            <input type="text" [(ngModel)]="form.analyses" placeholder="NFS, Glycémie, Bilan lipidique... (séparés par des virgules)">
          </div>
          <div class="form-group">
            <label>Commentaire médical confidentiel</label>
            <textarea [(ngModel)]="form.commentaire" placeholder="Notes personnelles, observations supplémentaires..."></textarea>
          </div>

          <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:8px;">
            <button class="btn btn-ghost" (click)="closeModal()">Annuler</button>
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
    .consultation-list { display: flex; flex-direction: column; gap: 14px; }
    .consult-card { padding: 0; overflow: hidden; animation: fadeInUp 0.35s ease both; }
    .consult-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 16px 20px; border-bottom: 1px solid var(--gray-100);
    }
    .ch-left { display: flex; align-items: center; gap: 12px; }
    .patient-avatar-sm {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
      color: white; font-size: 16px; font-weight: 700; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
    }
    .c-patient { font-size: 15px; font-weight: 600; color: var(--gray-800); }
    .c-date { font-size: 12px; color: var(--gray-500); }
    .expand-btn {
      background: var(--gray-100); border: none; border-radius: 8px;
      width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;
      cursor: pointer; color: var(--gray-600);
      &:hover { background: var(--gray-200); }
      .material-icons-round { font-size: 20px; }
    }
    .consult-body { padding: 16px 20px; }
    .diag-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--primary-50); color: var(--primary);
      padding: 6px 12px; border-radius: 8px; font-size: 13px; font-weight: 600;
      margin-bottom: 10px;
      .material-icons-round { font-size: 16px; }
    }
    .observation-preview { font-size: 13px; color: var(--gray-600); line-height: 1.6; }
    .consult-detail {
      padding: 0 20px 16px;
      border-top: 1px solid var(--gray-100);
      background: var(--gray-50);
      margin-top: 0;
      animation: fadeIn 0.2s ease;
    }
    .detail-row { padding: 12px 0; border-bottom: 1px solid var(--gray-200);
      &:last-child { border-bottom: none; }
      h5 { display: flex; align-items: center; gap: 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--gray-500); margin-bottom: 6px; font-weight: 600;
        .material-icons-round { font-size: 15px; }
      }
      p { font-size: 13px; color: var(--gray-700); }
    }
    .comment-text { background: #FFFBEB; border-left: 3px solid #F59E0B; padding: 8px 12px; border-radius: 0 6px 6px 0; font-size: 13px; color: var(--gray-700); }
    .tags-row { display: flex; flex-wrap: wrap; gap: 6px; }
    .consult-footer {
      display: flex; align-items: center; justify-content: space-between;
      padding: 12px 20px; border-top: 1px solid var(--gray-100); background: var(--gray-50);
    }
  `]
})
export class ConsultationComponent {
  consultations: Consultation[] = [];
  patients = this.dataService.patients;
  showModal = signal(false);
  expanded = signal<number | null>(null);

  form = { patientId: '', diagnostic: '', observations: '', prescription: '', analyses: '', commentaire: '' };

  constructor(private dataService: DataService) {
    this.consultations = [...this.dataService.consultations];
  }

  openModal() { this.showModal.set(true); }
  closeModal() { this.showModal.set(false); this.resetForm(); }

  toggleExpand(id: number) {
    this.expanded.set(this.expanded() === id ? null : id);
  }

  sauvegarder() {
    if (!this.form.patientId || !this.form.diagnostic) return;
    const patient = this.patients.find(p => p.id === +this.form.patientId);
    const newC: Consultation = {
      id: Date.now(),
      patientId: +this.form.patientId,
      patientNom: patient ? `${patient.prenom} ${patient.nom}` : '',
      date: new Date().toISOString().split('T')[0],
      diagnostic: this.form.diagnostic,
      observations: this.form.observations,
      prescription: this.form.prescription,
      analyses: this.form.analyses ? this.form.analyses.split(',').map(a => a.trim()) : [],
      commentaireMedical: this.form.commentaire
    };
    this.dataService.consultations.unshift(newC);
    this.consultations = [...this.dataService.consultations];
    this.closeModal();
  }

  resetForm() { this.form = { patientId: '', diagnostic: '', observations: '', prescription: '', analyses: '', commentaire: '' }; }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  }
}
