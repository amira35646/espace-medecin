import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'planning',
    pathMatch: 'full'
  },
  {
    path: 'planning',
    loadComponent: () => import('./components/planning/planning.component').then(m => m.PlanningComponent)
  },
  {
    path: 'rendez-vous',
    loadComponent: () => import('./components/rendez-vous/rendez-vous.component').then(m => m.RendezVousComponent)
  },
  {
    path: 'dossier-patient',
    loadComponent: () => import('./components/dossier-patient/dossier-patient.component').then(m => m.DossierPatientComponent)
  },
  {
    path: 'consultation',
    loadComponent: () => import('./components/consultation/consultation.component').then(m => m.ConsultationComponent)
  },
  {
    path: 'analyses',
    loadComponent: () => import('./components/analyses/analyses.component').then(m => m.AnalysesComponent)
  },
  {
    path: 'rapport',
    loadComponent: () => import('./components/rapport-medical/rapport-medical.component').then(m => m.RapportMedicalComponent)
  },
  {
    path: 'profil',
    loadComponent: () => import('./components/profil/profil.component').then(m => m.ProfilComponent)
  }
];
