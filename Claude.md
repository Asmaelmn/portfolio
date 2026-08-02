# CLAUDE.md — Portfolio personnel (Asmae)

Ce fichier résume le contexte du projet pour garder une continuité entre les sessions de travail.

## Objectif du projet

Site portfolio personnel (site **web**, pas app mobile) pour une étudiante en école d'ingénieur, présentant :
- Profil / présentation personnelle
- Parcours académique
- Expériences professionnelles
- Projets personnels
- Contact

**Public visé** : recruteurs, écoles, réseau professionnel.

## Contraintes de design

- Style **moderne, discret, très professionnel**, base plutôt claire (pas d'ambiance sombre par défaut)
- **Pas de gradients classiques** (éviter l'esthétique "flashy"/startup générique)
- Palette sobre, typographie soignée
- **100% responsive** (mobile, tablette, desktop)
- **Thème clair / sombre** (toggle utilisateur — le mode sombre existe en option, mais ce n'est pas le défaut ni l'ambiance générale visée)
- **Multilingue FR / EN** (toggle utilisateur)

## Stack technique confirmée

| Domaine | Choix | Raison |
|---|---|---|
| Framework web | **React** (confirmé : web, PAS React Native) | Composants réutilisables, standard de l'industrie |
| Langage | **TypeScript** | Typage statique, détection d'erreurs à l'écriture |
| Build tool | **Vite** | Remplace Create React App (déprécié), démarrage instantané, HMR rapide |
| Linter | **ESLint** | Standard, large communauté/documentation |
| i18n (FR/EN) | **react-i18next** | Librairie standard React pour la gestion multilingue |
| Thème clair/sombre | **CSS variables + React Context** | Léger, pas de dépendance externe nécessaire |
| Hébergement | **Firebase Hosting** | Gratuit, HTTPS auto, CDN, déploiement simple (`firebase deploy`) |
| Contrôle de version | **Git** | Historique, retour en arrière possible, publication future |

## Environnement de dev de l'utilisatrice

- OS : **Windows**
- Terminal : **Git Bash** (MINGW64)
- Rappel chemin Windows → Git Bash : `C:\Users\asmae\...` devient `/c/Users/asmae/...`

## État d'avancement

**Repo remis à zéro — on recommence depuis le tout début.**

1. ⬜ Se placer dans le dossier du repo (Git Bash)
2. ⬜ Créer le projet Vite (React + TypeScript + ESLint)
3. ⬜ `npm install` + `npm run dev`, vérifier que ça tourne
4. ⬜ Premier commit
5. ⬜ Nettoyer le boilerplate Vite par défaut
6. ⬜ Découper l'app en composants de sections : `Hero`, `About`, `Experience`, `Projects`, `Contact`
7. ⬜ Structure CSS + variables de thème clair/sombre
8. ⬜ Intégrer react-i18next (FR/EN)
9. ⬜ Responsive design
10. ⬜ Configuration Firebase Hosting + premier déploiement

## Structure de fichiers prévue (cible)

```
mon-portfolio/
├── src/
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   ├── contexts/
│   │   └── ThemeContext.tsx
│   ├── i18n/
│   │   ├── en.json
│   │   └── fr.json
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── (assets statiques : CV, images)
├── firebase.json
└── package.json
```

## Pédagogie / façon de travailler avec l'utilisatrice

- Toujours expliquer le **quoi / comment / pourquoi / quel outil et pourquoi ce choix**
- Avancer **étape par étape**, attendre confirmation avant de passer à la suite
- Anticiper les pièges liés à l'environnement Windows/Git Bash
- Introduire les concepts TypeScript progressivement au fil du code réel
- Reconfirmer les choix ambigus plutôt que supposer (ex: React vs React Native)
