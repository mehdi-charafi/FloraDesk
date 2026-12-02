# 🌿 FloraDesk — Gestion d'Inventaire & Suivi Météo de Pépinière

**FloraDesk** est une application web **100 % Vanilla JavaScript** (sans framework) conçue pour digitaliser le suivi quotidien des stocks d'une pépinière spécialisée dans les plantes ornementales, aromatiques, fruitières, succulentes et d'intérieur.

Elle remplace le suivi papier traditionnel par une interface réactive permettant de gérer l'inventaire en temps réel, de surveiller les alertes de stock critique et d'adapter l'entretien des cultures grâce à la météo locale.

## 📋 Table des matières

* [Fonctionnalités principales](#-fonctionnalités-principales)

* [Architecture du projet](#-architecture-du-projet)

* [Technologies utilisées](#-technologies-utilisées)

* [Installation et lancement](#-installation-et-lancement)

* [Règles de gestion et validation](#-règles-de-gestion-et-validation)

* [Organisation Agile & Sprints](#-organisation-agile--sprints)

* [Auteur](#-auteur)

## ✨ Fonctionnalités principales

### 📊 Tableau de bord & KPIs dynamiques

Calculés automatiquement en temps réel à chaque modification de l'inventaire (`reduce` et `filter`) :

* **Références en stock :** Nombre total d'espèces/variétés suivies.

* **Unités disponibles :** Quantité globale de plantes en stock toutes catégories confondues.

* **Valeur de l'inventaire :** Valorisation financière totale exprimée en **DH** ($\sum \text{prix} \times \text{quantité}$).

* **Compteur de stock critique :** Suivi rapide des variétés nécessitant un réapprovisionnement urgent.

### 🌱 Gestion complète de l'inventaire (CRUD) & Alertes

* **Chargement initial (`async / await`) :** Importation des données depuis le fichier local `plants.json` lors de la première visite.

* **Persistance automatique (`localStorage`) :** Sauvegarde instantanée des ajouts, modifications et suppressions après rechargement de la page.

* **Alerte Stock Critique :** Affichage automatique d'un badge visuel **« Stock critique »** dès que la quantité d'une plante est inférieure ou égale à **5** ($\text{quantité} \le 5$).

* **Ajout & Modification :** Modale accessible (`<dialog>`) avec pré-remplissage automatique en mode édition et validation stricte par **Regex** (avec détection des doublons sur le nom lors de l'ajout).

* **Suppression sécurisée :** Retrait d'une référence avec mise à jour immédiate du DOM et des indicateurs.

### 🔍 Recherche, Filtrage & Tri multi-critères

* **Recherche textuelle :** Filtrage dynamique par nom commun ou nom scientifique.

* **Filtrage par catégorie :** *Plante d'intérieur*, *Aromatique*, *Arbre fruitier*, *Succulente*, *Plante ornementale*.

* **Tri multi-critères :**

  * Nom (`A à Z` / `Z à A` via `localeCompare`)

  * Prix unitaire (`croissant` / `décroissant`)

  * Quantité en stock (`croissant` / `décroissant`)

* **Gestion des états UI :** État de chargement (*loading*), état vide (*empty state* contextuel) et messages d'erreur clairs.

### 🌤️ Widget Météo de la Pépinière par Ville

* Consultation de la météo locale en temps réel via une **API publique externe** (`fetch` / `async / await`).

* Sélection rapide parmi plusieurs villes marocaines (*Safi, Rabat, Youssoufia, Nador, Casablanca, Agadir, Marrakech, Meknès…*) ou recherche libre.

* Affichage de la **température actuelle (°C)**, de la **vitesse du vent (km/h)**, des **précipitations (mm)** et des conditions météorologiques pour guider l'arrosage quotidien.

## 🗂️ Architecture du projet

Le code est structuré de manière modulaire (ES Modules) afin de séparer clairement l'accès aux données, les appels API, la validation et le rendu DOM :

```
FloraDesk/
├── index.html              # Structure sémantique HTML5, modale <dialog> et template de carte
├── plants.json             # Jeu de données initial (120 variétés de plantes)
├── README.md               # Documentation du projet
└── src/
    ├── main.js             # Point d'entrée, initialisation et gestionnaires d'événements
    ├── storage.js          # Gestion de la persistance (localStorage : inventaire & filtres)
    ├── ui.js               # Rendu DOM dynamique, KPIs, modale, météo et états (empty/loading)
    ├── validation.js       # Règles de validation des formulaires par expressions régulières (Regex)
    └── services/
        └── api.js          # Appels asynchrones fetch (chargement plants.json & API météo)

```

## 🛠️ Technologies utilisées

* **HTML5 Sémantique & Accessibilité (ARIA) :** Balises structurantes (`<aside>`, `<main>`, `<section>`, `<article>`, `<template>`, `<dialog>`), attributs `aria-live`, `role="status"`, `role="alert"` et navigation clavier.

* **Tailwind CSS v4 :** Design responsive (*Mobile-first*, Tablette, Desktop) avec palette végétale apaisante.

* **JavaScript ES6+ (Vanilla JS) :** Modules ES (`import` / `export`), programmation asynchrone (`async` / `await`, `try` / `catch`), délégation d'événements et manipulation du DOM.

* **Web Storage API :** `localStorage` pour la persistance locale sans backend.

## 🚀 Installation et lancement

> **Note :** L'application utilisant des modules ES (`type="module"`) et `fetch()` pour charger `plants.json`, elle doit être exécutée via un serveur HTTP local (et non en ouvrant directement le fichier via `file://`).

1. **Cloner le dépôt :**

   ```
   git clone https://github.com/mehdi-charafi/FloraDesk.git
   cd floradesk
   
   ```

2. **Lancer un serveur local :**

   * **Avec VS Code :** Installer l'extension **Live Server**, faire un clic droit sur `index.html` et cliquer sur *Open with Live Server*.

   * **Avec Node.js / npx :**

     ```
     npx serve .
     
     ```

   * **Avec Python 3 :**

     ```
     python -m http.server 5500
     
     ```

3. **Accéder à l'application :**
   Ouvrir `http://localhost:5500` dans votre navigateur.

## ✅ Règles de gestion et validation

| Champ / Règle | Validation & Comportement | 
| ----- | ----- | 
| **Nom commun** | Obligatoire, nettoyé (`.trim()`), vérifié par Regex ; doublons bloqués lors de la création. | 
| **Catégorie** | Obligatoire parmi les 5 catégories officielles du catalogue. | 
| **Exposition** | Obligatoire (*Plein soleil*, *Mi-ombre*, *Ombre*, *Lumière indirecte*). | 
| **Quantité** | Nombre entier positif ou nul ($\ge 0$). Déclenche le badge **Stock critique** si $\le 5$. | 
| **Prix unitaire** | Nombre décimal strictement positif ($> 0$) en Dirhams (`DH`). | 
| **URL de l'image** | Facultative ; validée par Regex si renseignée (avec image de secours en cas d'erreur de chargement). | 

## 📅 Organisation Agile & Sprints

Le développement a été structuré sur **5 jours** (du 30/11/2026 au 04/12/2026) selon une approche incrémentale :

* **Sprint 1 (Jour 1) — Intégration, UI & Responsive :** Initialisation Git/GitHub, création de `plants.json`, maquettage HTML5 accessible et intégration Tailwind CSS.

* **Sprint 2 (Jours 2 & 3) — Logique JS, DOM & CRUD :** Rendu des cartes, calcul dynamique des KPIs (`reduce`/`filter`), badges de stock critique, formulaire CRUD complet et validation Regex.

* **Sprint 3 (Jour 4) — Asynchronisme, API & Recherche :** Chargement asynchrone JSON, intégration de l'API météo par ville avec gestion des erreurs/chargement, recherche, filtres et tri multi-critères.

* **Finalisation (Jour 5) — Tests, Persistance & Documentation :** Sauvegarde `localStorage`, tests de bout en bout, finitions responsive/accessibilité et rédaction du `README.md`.

## 👤 Auteur

Projet développé individuellement dans le cadre du brief **FloraDesk** (Soutenance du 07/12/2026).