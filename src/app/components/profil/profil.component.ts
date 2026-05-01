import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-in">
      <div class="page-header">
        <h1>Mon Profil</h1>
        <p>Gérer vos informations personnelles et préférences</p>
      </div>

      <div class="profil-grid">
        <!-- Profile Card -->
        <div class="card profile-card">
          <div class="profile-hero">
            <div class="profile-avatar-lg">
              <span class="material-icons-round">person</span>
            </div>
            <div class="online-badge">
              <div class="online-dot"></div>
              En ligne
            </div>
          </div>
          <div class="profile-name">{{ dataService.getMedecinName() }}</div>
          <div class="profile-spec">{{ dataService.medecin.specialite }}</div>

          <div class="profile-stats">
            <div class="ps-item">
              <span class="ps-value">{{ stats.consultations }}</span>
              <span class="ps-label">Consultations</span>
            </div>
            <div class="ps-item">
              <span class="ps-value">{{ stats.patients }}</span>
              <span class="ps-label">Patients</span>
            </div>
            <div class="ps-item">
              <span class="ps-value">{{ stats.rdv }}</span>
              <span class="ps-label">RDV ce mois</span>
            </div>
          </div>

          <button class="btn btn-primary" style="width:100%; margin-top:4px;" (click)="editing.set(!editing())">
            <span class="material-icons-round" style="font-size:16px">{{ editing() ? 'close' : 'edit' }}</span>
            {{ editing() ? 'Annuler' : 'Modifier le profil' }}
          </button>
        </div>

        <!-- Info -->
        <div class="card info-card">
          <h3 class="section-heading">Informations personnelles</h3>

          <div *ngIf="!editing()">
            <div class="info-rows">
              <div class="info-row" *ngFor="let item of infoItems">
                <span class="ir-icon material-icons-round">{{ item.icon }}</span>
                <div class="ir-body">
                  <span class="ir-label">{{ item.label }}</span>
                  <span class="ir-value">{{ item.value }}</span>
                </div>
              </div>
            </div>
          </div>

          <div *ngIf="editing()">
            <div class="grid-2">
              <div class="form-group">
                <label>Prénom</label>
                <input type="text" [value]="dataService.medecin.prenom">
              </div>
              <div class="form-group">
                <label>Nom</label>
                <input type="text" [value]="dataService.medecin.nom">
              </div>
            </div>
            <div class="form-group">
              <label>Spécialité</label>
              <input type="text" [value]="dataService.medecin.specialite">
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" [value]="dataService.medecin.email">
            </div>
            <div class="form-group">
              <label>Téléphone</label>
              <input type="tel" [value]="dataService.medecin.telephone">
            </div>
            <div style="display:flex; gap:10px; justify-content:flex-end;">
              <button class="btn btn-ghost" (click)="editing.set(false)">Annuler</button>
              <button class="btn btn-primary" (click)="editing.set(false)">
                <span class="material-icons-round" style="font-size:16px">save</span>
                Enregistrer
              </button>
            </div>
          </div>
        </div>

        <!-- Security -->
        <div class="card">
          <h3 class="section-heading">Sécurité</h3>
          <div class="security-items">
            <div class="sec-item">
              <div class="sec-icon green">
                <span class="material-icons-round">lock</span>
              </div>
              <div class="sec-body">
                <div class="sec-title">Mot de passe</div>
                <div class="sec-sub">Dernière modification il y a 30 jours</div>
              </div>
              <button class="btn btn-outline btn-sm">Changer</button>
            </div>
            <div class="sec-item">
              <div class="sec-icon blue">
                <span class="material-icons-round">verified_user</span>
              </div>
              <div class="sec-body">
                <div class="sec-title">Authentification 2FA</div>
                <div class="sec-sub">Non activée</div>
              </div>
              <button class="btn btn-primary btn-sm">Activer</button>
            </div>
          </div>
        </div>

        <!-- Preferences -->
        <div class="card">
          <h3 class="section-heading">Préférences</h3>
          <div class="pref-list">
            <div class="pref-item" *ngFor="let pref of preferences">
              <div class="pref-left">
                <span class="material-icons-round pref-icon">{{ pref.icon }}</span>
                <div>
                  <div class="pref-title">{{ pref.title }}</div>
                  <div class="pref-sub">{{ pref.sub }}</div>
                </div>
              </div>
              <div class="toggle" [class.on]="pref.enabled" (click)="pref.enabled = !pref.enabled">
                <div class="toggle-dot"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profil-grid { display: grid; grid-template-columns: 280px 1fr; grid-template-rows: auto auto; gap: 20px; }
    .profile-card { grid-row: 1 / 3; text-align: center; display: flex; flex-direction: column; align-items: center; }
    .profile-hero { position: relative; margin-bottom: 16px; }
    .profile-avatar-lg {
      width: 90px; height: 90px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary) 0%, var(--accent-light) 100%);
      color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto;
      .material-icons-round { font-size: 42px; }
    }
    .online-badge {
      display: flex; align-items: center; gap: 5px;
      position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
      background: white; border: 1px solid var(--gray-200);
      padding: 3px 10px; border-radius: 20px; font-size: 11px; color: var(--gray-600); white-space: nowrap;
    }
    .online-dot { width: 7px; height: 7px; background: #10B981; border-radius: 50%; }
    .profile-name { font-family: 'Poppins', sans-serif; font-size: 18px; font-weight: 700; color: var(--gray-800); }
    .profile-spec { font-size: 13px; color: var(--gray-500); margin: 4px 0 20px; }
    .profile-stats { display: flex; width: 100%; border: 1px solid var(--gray-200); border-radius: 10px; overflow: hidden; margin-bottom: 16px; }
    .ps-item { flex: 1; padding: 12px 8px; text-align: center; border-right: 1px solid var(--gray-200); &:last-child { border-right: none; } }
    .ps-value { display: block; font-size: 22px; font-weight: 700; color: var(--primary); }
    .ps-label { font-size: 11px; color: var(--gray-500); }

    .section-heading { font-size: 15px; font-weight: 600; color: var(--gray-800); margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--gray-100); }
    .info-rows { display: flex; flex-direction: column; gap: 4px; }
    .info-row { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-bottom: 1px solid var(--gray-100); &:last-child { border-bottom: none; } }
    .ir-icon { color: var(--primary); font-size: 20px; flex-shrink: 0; }
    .ir-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--gray-400); font-weight: 600; display: block; }
    .ir-value { font-size: 14px; color: var(--gray-800); font-weight: 500; display: block; margin-top: 2px; }

    .security-items { display: flex; flex-direction: column; gap: 14px; }
    .sec-item { display: flex; align-items: center; gap: 12px; }
    .sec-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
      &.green { background: #D1FAE5; color: #059669; }
      &.blue { background: var(--primary-50); color: var(--primary); }
      .material-icons-round { font-size: 20px; }
    }
    .sec-body { flex: 1; }
    .sec-title { font-size: 14px; font-weight: 600; color: var(--gray-800); }
    .sec-sub { font-size: 12px; color: var(--gray-500); }

    .pref-list { display: flex; flex-direction: column; gap: 14px; }
    .pref-item { display: flex; align-items: center; justify-content: space-between; }
    .pref-left { display: flex; align-items: center; gap: 12px; }
    .pref-icon { color: var(--primary); font-size: 22px; }
    .pref-title { font-size: 14px; font-weight: 500; color: var(--gray-800); }
    .pref-sub { font-size: 12px; color: var(--gray-500); }
    .toggle {
      width: 44px; height: 24px; border-radius: 12px; background: var(--gray-200);
      position: relative; cursor: pointer; transition: background 0.2s;
      &.on { background: var(--primary); }
    }
    .toggle-dot {
      width: 18px; height: 18px; border-radius: 50%; background: white;
      position: absolute; top: 3px; left: 3px; transition: left 0.2s;
      box-shadow: 0 1px 4px rgba(0,0,0,0.2);
    }
    .toggle.on .toggle-dot { left: 23px; }

    @media (max-width: 900px) { .profil-grid { grid-template-columns: 1fr; .profile-card { grid-row: auto; } } }
  `]
})
export class ProfilComponent {
  editing = signal(false);

  stats = {
    consultations: this.dataService.consultations.length,
    patients: this.dataService.patients.length,
    rdv: this.dataService.rendezVousList.length
  };

  infoItems = [
    { icon: 'badge', label: 'Nom complet', value: this.dataService.getMedecinName() },
    { icon: 'local_hospital', label: 'Spécialité', value: this.dataService.medecin.specialite },
    { icon: 'email', label: 'Email professionnel', value: this.dataService.medecin.email },
    { icon: 'phone', label: 'Téléphone', value: this.dataService.medecin.telephone },
  ];

  preferences = [
    { icon: 'notifications', title: 'Notifications', sub: 'Alertes et rappels', enabled: true },
    { icon: 'email', title: 'Emails automatiques', sub: 'Confirmation de RDV', enabled: true },
    { icon: 'dark_mode', title: 'Mode sombre', sub: 'Thème de l\'interface', enabled: false },
    { icon: 'sms', title: 'SMS patients', sub: 'Rappels par SMS', enabled: false },
  ];

  constructor(public dataService: DataService) {}
}
