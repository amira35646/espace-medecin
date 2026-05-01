import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { ResultatAnalyse } from '../../models/models';

@Component({
  selector: 'app-analyses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-in">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:24px;">
        <div class="page-header" style="margin-bottom:0">
          <h1>Résultats d'Analyses</h1>
          <p>Consultation, commentaires et suivi des résultats biologiques</p>
        </div>
        <button class="btn btn-primary" (click)="showModal.set(true)">
          <span class="material-icons-round" style="font-size:18px">upload_file</span>
          Ajouter résultat
        </button>
      </div>

      <!-- Stats -->
      <div class="stats-row" style="margin-bottom:20px;">
        <div class="mini-stat" [class.active]="activeFilter() === 'tous'" (click)="setFilter('tous')">
          <span class="ms-value">{{ analyses.length }}</span>
          <span class="ms-label">Total</span>
        </div>
        <div class="mini-stat normal" [class.active]="activeFilter() === 'normal'" (click)="setFilter('normal')">
          <span class="ms-value">{{ getCount('normal') }}</span>
          <span class="ms-label">Normal</span>
        </div>
        <div class="mini-stat anormal" [class.active]="activeFilter() === 'anormal'" (click)="setFilter('anormal')">
          <span class="ms-value">{{ getCount('anormal') }}</span>
          <span class="ms-label">Anormal</span>
        </div>
        <div class="mini-stat critique" [class.active]="activeFilter() === 'critique'" (click)="setFilter('critique')">
          <span class="ms-value">{{ getCount('critique') }}</span>
          <span class="ms-label">Critique</span>
        </div>
      </div>

      <!-- Table -->
      <div class="card" style="padding:0; overflow:hidden;">
        <div class="table-header">
          <h3>Résultats</h3>
          <div class="search-box">
            <span class="material-icons-round">search</span>
            <input type="text" placeholder="Rechercher..." [(ngModel)]="searchTerm" (ngModelChange)="filter()">
          </div>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Analyse</th>
              <th>Date</th>
              <th>Résultats</th>
              <th>Statut</th>
              <th>Commentaire</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let a of filtered">
              <td>
                <div style="display:flex; align-items:center; gap:8px;">
                  <div class="p-av">{{ a.patientNom.charAt(0) }}</div>
                  {{ a.patientNom }}
                </div>
              </td>
              <td><strong>{{ a.typeAnalyse }}</strong></td>
              <td>{{ formatDate(a.date) }}</td>
              <td class="result-cell">{{ a.resultats }}</td>
              <td><span class="badge" [class]="getBadge(a.statut)">{{ getLabel(a.statut) }}</span></td>
              <td class="comment-cell">{{ a.commentaire || '—' }}</td>
              <td>
                <div style="display:flex; gap:4px;">
                  <button class="icon-btn" title="Ajouter commentaire" (click)="openComment(a)">
                    <span class="material-icons-round">comment</span>
                  </button>
                  <button class="icon-btn" title="Attacher PDF">
                    <span class="material-icons-round">attach_file</span>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div *ngIf="filtered.length === 0" class="no-data">
          <span class="material-icons-round">science</span>
          <p>Aucun résultat trouvé</p>
        </div>
      </div>

      <!-- Comment Modal -->
      <div class="modal-overlay" *ngIf="commentModal()" (click)="commentModal.set(null)">
        <div class="modal-box" (click)="$event.stopPropagation()" style="max-width:420px">
          <div class="modal-header">
            <h2>Ajouter un commentaire</h2>
            <button class="close-btn" (click)="commentModal.set(null)">×</button>
          </div>
          <div class="form-group">
            <label>Patient: <strong>{{ commentModal()?.patientNom }}</strong></label>
          </div>
          <div class="form-group">
            <label>Analyse: <strong>{{ commentModal()?.typeAnalyse }}</strong></label>
          </div>
          <div class="form-group">
            <label>Commentaire médical</label>
            <textarea [(ngModel)]="commentText" placeholder="Votre commentaire médical..."></textarea>
          </div>
          <div style="display:flex; gap:10px; justify-content:flex-end;">
            <button class="btn btn-ghost" (click)="commentModal.set(null)">Annuler</button>
            <button class="btn btn-primary" (click)="saveComment()">Enregistrer</button>
          </div>
        </div>
      </div>

      <!-- Add Modal -->
      <div class="modal-overlay" *ngIf="showModal()" (click)="showModal.set(false)">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Nouveau Résultat d'Analyse</h2>
            <button class="close-btn" (click)="showModal.set(false)">×</button>
          </div>
          <div class="form-group">
            <label>Patient *</label>
            <select [(ngModel)]="newForm.patientId">
              <option value="">Sélectionner</option>
              <option *ngFor="let p of patients" [value]="p.id">{{ p.prenom }} {{ p.nom }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Type d'analyse *</label>
            <input type="text" [(ngModel)]="newForm.type" placeholder="Ex: HbA1c, NFS, Glycémie...">
          </div>
          <div class="form-group">
            <label>Résultats *</label>
            <textarea [(ngModel)]="newForm.resultats" placeholder="Valeurs obtenues..."></textarea>
          </div>
          <div class="form-group">
            <label>Statut</label>
            <select [(ngModel)]="newForm.statut">
              <option value="normal">Normal</option>
              <option value="anormal">Anormal</option>
              <option value="critique">Critique</option>
            </select>
          </div>
          <div class="form-group">
            <label>Commentaire</label>
            <input type="text" [(ngModel)]="newForm.commentaire" placeholder="Interprétation...">
          </div>
          <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:8px;">
            <button class="btn btn-ghost" (click)="showModal.set(false)">Annuler</button>
            <button class="btn btn-primary" (click)="addAnalyse()">Enregistrer</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stats-row { display: flex; gap: 14px; }
    .mini-stat {
      flex: 1; padding: 16px; background: white; border: 1.5px solid var(--gray-200);
      border-radius: var(--radius); text-align: center; cursor: pointer; transition: all 0.2s;
      &:hover { border-color: var(--primary); }
      &.active { border-color: var(--primary); background: var(--primary-50); }
      &.normal.active { border-color: #059669; background: #D1FAE5; }
      &.anormal.active { border-color: #D97706; background: #FEF3C7; }
      &.critique.active { border-color: var(--danger); background: #FEE2E2; }
    }
    .ms-value { display: block; font-size: 28px; font-weight: 700; color: var(--gray-800); }
    .ms-label { font-size: 12px; color: var(--gray-500); }
    .table-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 16px 20px; border-bottom: 1px solid var(--gray-100);
      h3 { font-size: 15px; font-weight: 600; color: var(--gray-800); }
    }
    .search-box {
      display: flex; align-items: center; gap: 8px;
      background: var(--gray-50); border: 1.5px solid var(--gray-200);
      border-radius: 8px; padding: 7px 12px;
      .material-icons-round { font-size: 18px; color: var(--gray-400); }
      input { border: none; background: transparent; font-size: 13px; width: 180px; }
    }
    .p-av {
      width: 28px; height: 28px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
      color: white; font-size: 12px; font-weight: 700;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .result-cell { font-size: 12px; color: var(--gray-600); max-width: 180px; }
    .comment-cell { font-size: 12px; color: var(--gray-500); max-width: 140px; }
    .icon-btn {
      width: 28px; height: 28px; border-radius: 6px; background: var(--gray-100);
      border: none; cursor: pointer; color: var(--gray-500); display: flex; align-items: center; justify-content: center;
      &:hover { background: var(--primary-50); color: var(--primary); }
      .material-icons-round { font-size: 16px; }
    }
    .no-data { text-align: center; padding: 48px; color: var(--gray-400);
      .material-icons-round { font-size: 40px; display: block; margin-bottom: 8px; }
    }
  `]
})
export class AnalysesComponent {
  analyses: ResultatAnalyse[] = [];
  filtered: ResultatAnalyse[] = [];
  patients = this.dataService.patients;
  activeFilter = signal('tous');
  showModal = signal(false);
  commentModal = signal<ResultatAnalyse | null>(null);
  searchTerm = '';
  commentText = '';
  newForm = { patientId: '', type: '', resultats: '', statut: 'normal', commentaire: '' };

  constructor(private dataService: DataService) {
    this.analyses = [...this.dataService.analyses];
    this.filtered = [...this.analyses];
  }

  setFilter(f: string) { this.activeFilter.set(f); this.filter(); }

  filter() {
    let list = this.analyses;
    if (this.activeFilter() !== 'tous') list = list.filter(a => a.statut === this.activeFilter());
    if (this.searchTerm) {
      const s = this.searchTerm.toLowerCase();
      list = list.filter(a => a.patientNom.toLowerCase().includes(s) || a.typeAnalyse.toLowerCase().includes(s));
    }
    this.filtered = list;
  }

  getCount(statut: string): number { return this.analyses.filter(a => a.statut === statut).length; }

  openComment(a: ResultatAnalyse) { this.commentModal.set(a); this.commentText = a.commentaire || ''; }

  saveComment() {
    const a = this.commentModal();
    if (a) { a.commentaire = this.commentText; }
    this.commentModal.set(null);
  }

  addAnalyse() {
    if (!this.newForm.patientId || !this.newForm.type) return;
    const p = this.patients.find(p => p.id === +this.newForm.patientId);
    const a: ResultatAnalyse = {
      id: Date.now(), patientId: +this.newForm.patientId,
      patientNom: p ? `${p.prenom} ${p.nom}` : '',
      date: new Date().toISOString().split('T')[0],
      typeAnalyse: this.newForm.type, resultats: this.newForm.resultats,
      statut: this.newForm.statut as any, commentaire: this.newForm.commentaire
    };
    this.dataService.analyses.unshift(a);
    this.analyses = [...this.dataService.analyses];
    this.filter();
    this.showModal.set(false);
    this.newForm = { patientId: '', type: '', resultats: '', statut: 'normal', commentaire: '' };
  }

  getBadge(statut: string): string {
    return statut === 'normal' ? 'success' : statut === 'critique' ? 'danger' : 'warning';
  }
  getLabel(statut: string): string {
    return statut === 'normal' ? 'Normal' : statut === 'critique' ? 'Critique' : 'Anormal';
  }
  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  }
}
