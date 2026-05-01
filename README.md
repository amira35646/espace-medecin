# 🏥 Espace Médecin - Application Angular

Application Angular complète pour la gestion de l'espace médecin avec sidebar de navigation.

## 🚀 Installation et Démarrage

### Prérequis
- **Node.js** v18+ (https://nodejs.org)
- **npm** v9+

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer l'application
npm start
```

L'application sera accessible sur **http://localhost:4200**

---

## 📋 Fonctionnalités

| Page | Description |
|------|-------------|
| 🗓️ **Planning** | Vue du planning quotidien avec timeline et statistiques |
| 📅 **Rendez-vous** | Accepter / refuser les RDV, filtrage par statut |
| 📁 **Dossiers Patients** | Fiche détaillée patients (allergies, antécédents, coordonnées) |
| 🩺 **Consultations** | Enregistrer diagnostics, observations, prescriptions, analyses |
| 🔬 **Analyses** | Résultats biologiques avec statut (Normal/Anormal/Critique) |
| 📄 **Rapports** | Génération de rapports médicaux |
| 👤 **Profil** | Informations du médecin et préférences |

---

## 🎨 Design
- **Palette** : Bleu (#1565C0) et Blanc
- **Typography** : Inter + Poppins
- **Icons** : Material Icons Rounded
- **Architecture** : Angular 17 Standalone Components

---

## 🗂️ Structure du Projet

```
src/app/
├── components/
│   ├── sidebar/          # Menu de navigation
│   ├── planning/         # Page planning
│   ├── rendez-vous/      # Gestion RDV
│   ├── dossier-patient/  # Dossiers patients
│   ├── consultation/     # Consultations
│   ├── analyses/         # Résultats d'analyses
│   ├── rapport-medical/  # Rapports
│   └── profil/           # Profil médecin
├── models/               # Interfaces TypeScript
├── services/             # Service de données
├── app.component.ts      # Composant racine
├── app.routes.ts         # Routes
└── app.config.ts         # Configuration
```
