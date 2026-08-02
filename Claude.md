# CLAUDE.md — Portfolio personnel (Asmae)

Ce fichier résume le contexte du projet pour garder une continuité entre les sessions de travail.

## Objectif du projet

Site portfolio personnel pour une étudiante en école d'ingénieur, présentant :
- Profil / présentation personnelle
- Parcours académique
- Expériences professionnelles
- Projets personnels
- Contact

**Public visé** : recruteurs, écoles, réseau professionnel.


## Contraintes de design

- Style **moderne, discret, très professionnel mais pas sombre** 
- **Pas de gradients classiques** (éviter l'esthétique "flashy"/startup générique)
- Palette sobre, typographie soignée
- **100% responsive** (mobile, tablette, desktop)
- **Thème clair / sombre** (toggle utilisateur)
- **Multilingue FR / EN** (toggle utilisateur)

## Stack technique choisie

| Domaine | Choix | Raison |
|---|---|---|
| Framework web | **React** (web, PAS React Native) | Composants réutilisables, standard de l'industrie |
| Langage | **TypeScript** | Typage statique, détection d'erreurs à l'écriture (choix assumé malgré la courbe d'apprentissage plus dense) |
| Build tool | **Vite** | Remplace Create React App (déprécié), démarrage instantané, HMR rapide |
| Linter | **ESLint** | Standard, large communauté/documentation (préféré à Oxlint pour l'apprentissage) |
| i18n (FR/EN) | **react-i18next** (à installer) | Librairie standard React pour la gestion multilingue |
| Thème clair/sombre | **CSS variables + React Context** (à implémenter) | Pas de librairie lourde nécessaire |
| Hébergement | **Firebase Hosting** | Gratuit, HTTPS auto, CDN, déploiement simple (`firebase deploy`) |
| Contrôle de version | **Git** (dépôt local initialisé) | Historique, retour en arrière possible, publication future |


## Pédagogie / façon de travailler avec l'utilisatrice

- Toujours expliquer le **quoi / comment / pourquoi / quel outil et pourquoi ce choix**
- Avancer **étape par étape**, attendre confirmation avant de passer à la suite
- Introduire les concepts TypeScript progressivement au fil du code réel (pas de cours magistral à part)