# Section « Enseignement » — mode d'emploi

## Installation
Copier le dossier `enseignement/` à la racine du dépôt `lewys242/lewys242.github.io`, puis faire un commit et un push.
Le site sera en ligne à l'adresse : https://lewys242.github.io/enseignement/

## Ajouter un TD
1. Déposer le PDF dans `docs/<cours>/`, par exemple `docs/inf2211/td04.pdf`.
2. Dans `data.js`, copier un bloc de TD existant et modifier `id`, `titre`, les dates, `objectifs` et `pdf`.
3. Faire un commit et un push. L'adresse du TD est `.../enseignement/#inf2211-td04`.
4. Ouvrir cette page, cliquer sur « Copier le QR (SVG) » et coller le QR code dans l'en-tête du sujet Word.

## Corriger un énoncé déjà distribué
Ajouter une ligne dans `errata` du TD concerné : `{ date: "2026-12-10", texte: "..." }`.

## Corrigés
Le lien du corrigé ne s'affiche qu'à partir de la date indiquée dans `corrige.date`.
ATTENTION : c'est un simple affichage. Un étudiant qui devine l'adresse du fichier peut l'ouvrir.
Ne déposer le PDF du corrigé dans `docs/` qu'à la date de publication.

## Paramètres personnels (par matricule)
Dans `parametres`, `{n}` est remplacé par les 3 derniers chiffres du matricule (087 → 87)
et `{n2}` par ce même nombre sur 2 chiffres (87 → 87, 5 → 05).
Mettre `parametres: null` pour un TD sans valeurs personnelles.
Deux étudiants dont le matricule finit par les mêmes 3 chiffres auront les mêmes valeurs : vérifier la liste de la classe.
