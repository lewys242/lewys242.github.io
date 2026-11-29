# Section « Enseignement » — mode d'emploi

## Organisation : un espace par école
| Espace | Adresse à donner aux étudiants | Fichier à modifier |
|---|---|---|
| ESGAE | https://lewys242.github.io/enseignement/esgae/ | `esgae/data.js` |
| ULC   | https://lewys242.github.io/enseignement/ulc/   | `ulc/data.js` |

- Chaque espace n'affiche que ses propres cours ; aucune page ne renvoie vers l'autre école.
- La page https://lewys242.github.io/enseignement/ n'affiche aucune école.
- Fichiers communs (à ne pas modifier) : `app.js`, `style.css`, `qrcode.js`.
- Ne jamais écrire le nom d'une école dans le fichier de l'autre.

## Ajouter un TD (exemple : ESGAE)
1. Déposer le PDF dans `esgae/docs/<cours>/`, par exemple `esgae/docs/inf2211/td04.pdf`.
2. Dans `esgae/data.js`, copier un bloc de TD existant et modifier `id`, `titre`, les dates, `objectifs` et `pdf`.
3. Faire un commit et un push. L'adresse du TD est `.../enseignement/esgae/#inf2211-td04`.
4. Ouvrir cette page, cliquer sur « Copier le QR (SVG) » et coller le QR code dans l'en-tête du sujet Word.

## Publication programmée
Un TD reste invisible (liste et QR code) jusqu'à sa date `publie`. Tu peux donc l'ajouter à l'avance.

## Corriger un énoncé déjà distribué
Ajouter une ligne dans `errata` du TD concerné : `{ date: "2026-12-10", texte: "..." }`.

## Corrigés
Le lien du corrigé ne s'affiche qu'à partir de la date indiquée dans `corrige.date`.
ATTENTION : c'est un simple affichage. Un étudiant qui devine l'adresse du fichier peut l'ouvrir.
Ne déposer le PDF du corrigé qu'à la date de publication.

## Paramètres personnels (par matricule)
Dans `parametres`, `{n}` est remplacé par les 3 derniers chiffres du matricule (087 → 87)
et `{n2}` par ce même nombre sur 2 chiffres.
Mettre `parametres: null` pour un TD sans valeurs personnelles.

## Liens LinkedIn et portfolio
Ils sont vides par défaut (`linkedin: ""`, `portfolio: ""`), car ces pages peuvent mentionner
tes autres établissements. Les remplir seulement si tu acceptes ce risque.

## Limite à connaître
Le dépôt GitHub est public : une personne qui explore le dépôt sur github.com peut voir les deux dossiers.
Un étudiant qui suit simplement ses QR codes et son lien ne voit que son école.

## Après chaque modification (forcer la mise à jour chez les étudiants)
Dans `esgae/index.html` (ou `ulc/index.html`), changer le numéro `?v=...` présent sur les 4 lignes
`style.css`, `qrcode.js`, `data.js` et `app.js` (par exemple `?v=20261129b` → `?v=20261205a`).
Sans cela, un navigateur peut afficher l'ancienne version pendant une dizaine de minutes.
