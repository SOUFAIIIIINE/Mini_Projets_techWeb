# QuizMaster — Mini-Projet Angular 17+ (EST Tétouan)

Application web frontend complète développée avec **Angular 17+** (Standalone Components, Signals, Reactive Forms, Lazy Routing, i18n RTL/LTR, Mode Clair/Sombre) au thème **Émeraude & Ambre** (identique à la structure professionnelle demandée avec palette personnalisée).

## Fonctionnalités Implémentées
- **Catalogue de Quiz** : Filtrage par catégorie, difficulté (`Facile`, `Moyen`, `Difficile`), recherche, **Import / Export JSON**, et **Classement Top 5** par quiz.
- **Deux Modes de Passage** :
  - **Quiz Test (Entraînement)** : Chronomètre par question (Signal), feedback instantané, possibilité de passer librement.
  - **Quiz Exam (Examen Officiel)** : Chronomètre strict + **délai suspense avant révélation de la correction** (la solution n'apparaît pas immédiatement, une animation d'analyse s'affiche pendant 1.8s avant de révéler la bonne/mauvaise réponse), suivi du calcul final de la **note (/20 et %)** et enregistrement dans le classement.
- **Création de Quiz** : Formulaire réactif (`FormArray`) avec minimum 5 questions, 4 choix par question, validateur personnalisé (bonne réponse obligatoire), et sauvegarde dans `localStorage`.
- **Résultats & Historique** : Note détaillée, taux de réussite, récapitulatif question par question, et historique des 10 dernières parties (`localStorage`).
- **Internationalisation (i18n)** : Français (`fr`), Anglais (`en`) et Arabe (`ar` avec bascule automatique `dir="rtl"`).

## Installation & Lancement
```bash
npm install
ng serve
```
Ouvrir `http://localhost:4200`.
