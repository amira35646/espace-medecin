import { Injectable } from '@angular/core';
import { Medecin, Patient, RendezVous, Consultation, ResultatAnalyse, RapportMedical } from '../models/models';

@Injectable({ providedIn: 'root' })
export class DataService {

  readonly medecin: Medecin = {
    id: 1,
    nom: 'Benali',
    prenom: 'Ahmed',
    specialite: 'Médecine Générale',
    email: 'a.benali@clinique.tn',
    telephone: '+216 71 123 456'
  };

  readonly patients: Patient[] = [
    {
      id: 1, nom: 'Trabelsi', prenom: 'Sonia', dateNaissance: '1985-03-12',
      telephone: '+216 20 111 222', email: 'sonia.t@email.com',
      adresse: '12 Rue de la République, Tunis', numeroSecu: 'TN-85-031-0012',
      groupeSanguin: 'A+', allergies: ['Pénicilline'], antecedents: ['Hypertension']
    },
    {
      id: 2, nom: 'Bouaziz', prenom: 'Karim', dateNaissance: '1972-07-25',
      telephone: '+216 98 333 444', email: 'k.bouaziz@email.com',
      adresse: '45 Avenue Habib Bourguiba, Tunis', numeroSecu: 'TN-72-072-0045',
      groupeSanguin: 'O-', allergies: [], antecedents: ['Diabète type 2', 'Cholestérol']
    },
    {
      id: 3, nom: 'Mansouri', prenom: 'Leila', dateNaissance: '1990-11-08',
      telephone: '+216 55 555 666', email: 'leila.m@email.com',
      adresse: '78 Rue Ibn Khaldoun, Sfax', numeroSecu: 'TN-90-110-0078',
      groupeSanguin: 'B+', allergies: ['Aspirine', 'Ibuprofen'], antecedents: ['Asthme']
    },
    {
      id: 4, nom: 'Gharbi', prenom: 'Mohamed', dateNaissance: '1965-05-30',
      telephone: '+216 22 777 888', email: 'm.gharbi@email.com',
      adresse: '3 Rue de Carthage, Bizerte', numeroSecu: 'TN-65-053-0003',
      groupeSanguin: 'AB+', allergies: [], antecedents: ['Arthrite']
    },
    {
      id: 5, nom: 'Saidi', prenom: 'Amira', dateNaissance: '1998-02-14',
      telephone: '+216 50 999 000', email: 'amira.s@email.com',
      adresse: '22 Rue du Lac, Tunis', numeroSecu: 'TN-98-021-0022',
      groupeSanguin: 'A-', allergies: ['Latex'], antecedents: []
    }
  ];

  rendezVousList: RendezVous[] = [
    { id: 1, patientId: 1, patientNom: 'Sonia Trabelsi', date: '2024-01-15', heure: '09:00', type: 'Consultation', statut: 'en-attente', motif: 'Douleurs abdominales' },
    { id: 2, patientId: 2, patientNom: 'Karim Bouaziz', date: '2024-01-15', heure: '10:30', type: 'Suivi', statut: 'confirme', motif: 'Contrôle diabète' },
    { id: 3, patientId: 3, patientNom: 'Leila Mansouri', date: '2024-01-15', heure: '11:00', type: 'Consultation', statut: 'en-attente', motif: 'Crise asthmatique' },
    { id: 4, patientId: 4, patientNom: 'Mohamed Gharbi', date: '2024-01-16', heure: '14:00', type: 'Suivi', statut: 'confirme', motif: 'Douleurs articulaires' },
    { id: 5, patientId: 5, patientNom: 'Amira Saidi', date: '2024-01-16', heure: '15:30', type: 'Urgence', statut: 'en-attente', motif: 'Fièvre élevée' },
    { id: 6, patientId: 1, patientNom: 'Sonia Trabelsi', date: '2024-01-17', heure: '09:30', type: 'Résultats', statut: 'confirme', motif: 'Résultats analyses' },
    { id: 7, patientId: 2, patientNom: 'Karim Bouaziz', date: '2024-01-10', heure: '11:00', type: 'Suivi', statut: 'termine', motif: 'Bilan trimestriel' },
  ];

  consultations: Consultation[] = [
    {
      id: 1, patientId: 2, patientNom: 'Karim Bouaziz', date: '2024-01-10',
      diagnostic: 'Diabète type 2 - déséquilibré', observations: 'Glycémie à jeun 1.8 g/L. Patient non compliant au traitement.',
      prescription: 'Metformine 850mg 2x/jour', analyses: ['HbA1c', 'Bilan rénal', 'Bilan lipidique'],
      commentaireMedical: 'Patient à risque cardiovasculaire élevé. Suivi mensuel nécessaire.'
    },
    {
      id: 2, patientId: 3, patientNom: 'Leila Mansouri', date: '2024-01-08',
      diagnostic: 'Crise d\'asthme légère', observations: 'DEP à 70% de la théorique. Sibilants bilatéraux.',
      prescription: 'Ventoline spray 2 bouffées si besoin', analyses: ['Spirométrie'],
      commentaireMedical: 'Revoir la technique d\'inhalation.'
    }
  ];

  analyses: ResultatAnalyse[] = [
    { id: 1, patientId: 2, patientNom: 'Karim Bouaziz', date: '2024-01-12', typeAnalyse: 'HbA1c', resultats: '8.2% (Norme: <7%)', statut: 'anormal', commentaire: 'Diabète déséquilibré' },
    { id: 2, patientId: 2, patientNom: 'Karim Bouaziz', date: '2024-01-12', typeAnalyse: 'Bilan Lipidique', resultats: 'Cholestérol total: 2.1 g/L', statut: 'anormal', commentaire: 'Hypercholestérolémie' },
    { id: 3, patientId: 1, patientNom: 'Sonia Trabelsi', date: '2024-01-14', typeAnalyse: 'NFS', resultats: 'Globules blancs: 8500/mm³', statut: 'normal', commentaire: 'Résultats dans la norme' },
    { id: 4, patientId: 3, patientNom: 'Leila Mansouri', date: '2024-01-09', typeAnalyse: 'Spirométrie', resultats: 'VEMS/CV: 68%', statut: 'anormal', commentaire: 'Syndrome obstructif modéré' },
    { id: 5, patientId: 5, patientNom: 'Amira Saidi', date: '2024-01-13', typeAnalyse: 'CRP', resultats: 'CRP: 45 mg/L (Norme: <5)', statut: 'critique', commentaire: 'Syndrome inflammatoire important' },
  ];

  rapports: RapportMedical[] = [
    { id: 1, patientId: 2, patientNom: 'Karim Bouaziz', date: '2024-01-10', titre: 'Rapport de suivi diabète', contenu: 'Patient diabétique de type 2 depuis 2015...', type: 'Suivi' },
    { id: 2, patientId: 1, patientNom: 'Sonia Trabelsi', date: '2024-01-14', titre: 'Bilan annuel', contenu: 'Patiente en bonne santé générale...', type: 'Bilan' },
  ];

  getMedecinName(): string {
    return `Dr. ${this.medecin.prenom} ${this.medecin.nom}`;
  }

  getPatientById(id: number): Patient | undefined {
    return this.patients.find(p => p.id === id);
  }

  getRendezVousByStatut(statut: string): RendezVous[] {
    return this.rendezVousList.filter(rv => rv.statut === statut);
  }

  accepterRdv(id: number): void {
    const rdv = this.rendezVousList.find(r => r.id === id);
    if (rdv) rdv.statut = 'confirme';
  }

  refuserRdv(id: number): void {
    const rdv = this.rendezVousList.find(r => r.id === id);
    if (rdv) rdv.statut = 'refuse';
  }
}
