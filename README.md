<div align="center">

# 🏨 Dar Anfa Palace — Hôtel de Luxe & Réservation Directe

**Expérience digitale hôtelière cinq étoiles à Casablanca : présentation éditoriale des chambres & suites, gastronomie, spa & hammam traditionnel, simulateur de séjour dynamique et réservation directe multilingue (FR / EN / AR avec support RTL).**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript%20ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![i18n / RTL](https://img.shields.io/badge/i18n-FR%20%C2%B7%20EN%20%C2%B7%20AR%20(RTL)-B5945B?style=for-the-badge)](#)
[![Vercel](https://img.shields.io/badge/D%C3%A9ploy%C3%A9%20sur-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://dar-anfa-palace.vercel.app/)

<br />

[![Visiter le site](https://img.shields.io/badge/%F0%9F%8C%90%20Visiter%20Dar%20Anfa%20Palace-1B3B32?style=for-the-badge)](https://dar-anfa-palace.vercel.app/)
[![Étude de cas](https://img.shields.io/badge/%F0%9F%93%96%20%C3%89tude%20de%20cas%20Portfolio-111827?style=for-the-badge)](https://omarbk-portfolio.vercel.app/project-daranfa.html)

<br />

<img src="https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/1.jpg" alt="Dar Anfa Palace — Page d'accueil" width="100%" />

</div>

---

## 📌 Présentation

**Dar Anfa Palace** est un site vitrine et de réservation directe conçu pour un établissement hôtelier de luxe à Casablanca. L'interface allie **direction artistique éditoriale** (typographie raffinée, palette vert profond & or sablé, animations douces au défilement) et **parcours de conversion sans friction** : sélection des dates, calcul automatique du tarif total du séjour et envoi instantané de la demande via **WhatsApp** ou **E-mail**.

---

## 📸 Aperçu en images

| 🛏️ Catalogue Chambres & Suites | 🏛️ Fiche Détaillée d'une Suite |
| :---: | :---: |
| ![Chambres et suites](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/2.jpg) | ![Fiche Suite Junior](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/3.jpg) |
| *Barre de séjour rapide, superficies, capacités et tarifs par nuit* | *Galerie photo dédiée, équipements premium et estimation tarifaire* |

| 📅 Parcours de Réservation Directe | 🍽️ Table Gastronomique « Le Cèdre » |
| :---: | :---: |
| ![Réservation directe](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/4.jpg) | ![Restaurant Le Cèdre](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/5.jpg) |
| *Calcul dynamique du nombre de nuits et envoi WhatsApp / Email* | *Mise en valeur de la gastronomie marocaine contemporaine* |

| 🧖‍♀️ Bien-être & Hammam « Spa Anfa » | 🌍 Interface Arabe Complète (RTL) |
| :---: | :---: |
| ![Spa Anfa](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/6.jpg) | ![Version Arabe RTL](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/8.jpg) |
| *Univers sensoriel dédié aux soins et rituels du hammam* | *Adaptation intégrale de la typographie et de la mise en page droite-gauche* |

---

## ✨ Fonctionnalités clés

- **Catalogue dynamique piloté par les données (`data/rooms.json`)** : Chambres Deluxe, Suites Junior et Suites Royales chargées dynamiquement avec photos haute définition (`.webp`), superficies, capacités et prix par nuitée.
- **Simulateur de séjour & réservation directe (`reserver.html`)** : Sélection des dates d'arrivée/départ, catégorie et nombre d'hôtes, calcul instantané du montant estimé et transmission pré-remplie par **WhatsApp** ou **E-mail**.
- **Écosystème hôtelier complet** : Pages dédiées pour la gastronomie (`restaurant.html`), le bien-être (`spa.html`), les expériences exclusives (`experiences.html`), les offres saisonnières (`offres.html`), les engagements durables (`engagement.html`), la galerie filtrable (`galerie.html`) et l'espace client (`account.html`).
- **Internationalisation avancée (`i18n.js` / `i18n-data.js`)** : Traduction intégrale en **Français**, **Anglais** et **Arabe** avec bascule automatique en **RTL** (`dir="rtl"`).
- **Performance & Animations (`motion.js`)** : Visuels optimisés au format WebP, animations fluides au scroll, composants d'en-tête/pied de page unifiés (`layout.js`) et configuration d'en-têtes HTTP (`_headers`).

---

## 📂 Structure du projet

```text
Dar-Anfa-Palace/
└── site/
    ├── index.html                  # Accueil immersif avec barre de recherche de séjour
    ├── room.html                   # Fiche détaillée dynamique d'une chambre ou suite
    ├── reserver.html               # Calculateur de tarif et formulaire de réservation directe
    ├── restaurant.html / spa.html  # Univers Gastronomie (Le Cèdre) & Bien-être (Spa Anfa)
    ├── experiences.html / offres.html / galerie.html / engagement.html / contact.html / account.html
    ├── data/rooms.json             # Catalogue structuré des chambres, équipements et tarifs
    ├── app.css / pages.css         # Design system éditorial, typographie et responsive/RTL
    ├── layout.js / site.js / motion.js / config.js
    ├── i18n.js / i18n-data.js      # Moteur multilingue FR / EN / AR
    └── img/                        # Photographies optimisées WebP, JPG et icônes SVG
```

---

## 🚀 Lancement en local

```bash
git clone https://github.com/omarbakkali/Dar-Anfa-Palace.git
cd Dar-Anfa-Palace/site
npx serve .
```

---

## 🌐 Autres Projets & Repositories

| Projet | Description courte | Liens |
| :--- | :--- | :---: |
| **[Omarbk-portfolio](https://github.com/omarbakkali/Omarbk-portfolio)** | Portfolio interactif trilingue (FR/EN/AR) avec études de cas | [🌐 Site](https://omarbk-portfolio.vercel.app) · [💻 Repo](https://github.com/omarbakkali/Omarbk-portfolio) |
| **MOREA Concierge** | Plateforme vitrine & réservation pour conciergerie premium | [🌐 Site](https://moreaconcierge.com/) · [📖 Étude](https://omarbk-portfolio.vercel.app/project-morea.html) |
| **[SyndicPro](https://github.com/omarbakkali/SyndicPro)** | Gestion complète de copropriété (Admin, Syndic, Copropriétaire) | [🌐 Démo](https://omar.gt.tc/SyndicPro/syndic-app-php5/login.php) · [💻 Repo](https://github.com/omarbakkali/SyndicPro) |
| **[TECHSOL](https://github.com/omarbakkali/TECHSOL)** | Portail web de réservation d'espaces professionnels (PHP/MySQL) | [🌐 Démo](https://omar.gt.tc/techsol_portail_reservation_v3/) · [💻 Repo](https://github.com/omarbakkali/TECHSOL) |
| **[zone-des-jeux](https://github.com/omarbakkali/zone-des-jeux)** | Boutique gaming animée (GSAP/Lenis) + API Serverless | [🌐 Site](https://zone-de-jeux.vercel.app) · [💻 Repo](https://github.com/omarbakkali/zone-des-jeux) |
| **[NETTOCAR](https://github.com/omarbakkali/NETTOCAR)** | Application desktop VB.NET de gestion de centres de lavage auto | [💻 Repo](https://github.com/omarbakkali/NETTOCAR) · [📖 Étude](https://omarbk-portfolio.vercel.app/project-nettocar.html) |

---

## 👤 Auteur

**Omar El Bakkali** — *Développeur Web & Logiciel Full-Stack*
[Portfolio](https://omarbk-portfolio.vercel.app) · [GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [bakkaliomar26@gmail.com](mailto:bakkaliomar26@gmail.com)
