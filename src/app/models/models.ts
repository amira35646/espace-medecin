export interface Medecin {
  id: number;
  nom: string;
  prenom: string;
  specialite: string;
  email: string;
  telephone: string;
  avatar?: string;
}

export interface Patient {
  id: number;
  nom: string;
  prenom: string;
  dateNaissance: string;
  telephone: string;
  email: string;
  adresse: string;
  numeroSecu: string;
  groupeSanguin: string;
  allergies: string[];
  antecedents: string[];
}

export interface RendezVous {
  id: number;
  patientId: number;
  patientNom: string;
  date: string;
  heure: string;
  type: string;
  statut: 'en-attente' | 'confirme' | 'refuse' | 'termine';
  motif: string;
}

export interface Consultation {
  id: number;
  patientId: number;
  patientNom: string;
  date: string;
  diagnostic: string;
  observations: string;
  prescription?: string;
  ordonnance?: string;
  analyses?: string[];
  commentaireMedical?: string;
}

export interface ResultatAnalyse {
  id: number;
  patientId: number;
  patientNom: string;
  date: string;
  typeAnalyse: string;
  resultats: string;
  statut: 'normal' | 'anormal' | 'critique';
  commentaire?: string;
  fichierPdf?: string;
}

export interface RapportMedical {
  id: number;
  patientId: number;
  patientNom: string;
  date: string;
  titre: string;
  contenu: string;
  type: string;
}
