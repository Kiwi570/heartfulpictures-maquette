# Rapport d’audit

Projet : `heartfulpictures-maquette` · 30/11/2026 18:28:04 · 8 min · 3 page(s) · audit standard ciblé sur /,/soul-portraits,/retreats-events (étapes : fichiers, mesures, films, parcours, mouvement)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261130-171947-standard-cible-partiel` · version ?v=2
- Échecs : **1**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (33), balayage (3), films d’ouverture (6), films de transition (6), intro accélérable et passable (7), menu (1), clavier (3), liens et boutons (3), liens profonds (16), liens vers la page en cours (3), changements de hauteur (3), parcours du projet (1), mouvement (6), effets du plan (8), souris immobile (4)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-170047-standard | standard | toutes | toutes | 16 | 7 | 1 | échecs |
| **20261130-171947-standard-cible-partiel** (celle-ci) | standard | /,/soul-portraits,/retreats-events | fichiers, mesures, films, parcours, mouvement | 1 | 2 | 0 | échecs |

## Échecs

### texte coupé (1)

- **texte coupé** — `/` — section#debut > div.hero-cercle:nth-of-type(2) > div.cercle > button.cercle-aide « SPIN THE CIRCLE · OPEN THE PHOTOS » — coupé par section#debut « SOFIE LUYTEN · PHOTOGRAPHER · FLANDERS HeArtful pi » _(844×390 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/soul-portraits` — écran différent à la même position après rechargement (8.5 %), voir comparaisons/rechargement-soul-portraits-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 2 étape(s) notée(s), 26 min de travail pour 80 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /retreats-events, /soul-portraits.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2656 ms depuis le premier octet
- Ouverture /retreats-events (1366×768) : 2600 ms depuis le premier octet
- Ouverture /soul-portraits (1366×768) : 2618 ms depuis le premier octet
- film de l'ouverture /soul-portraits 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2672 ms depuis le premier octet
- Ouverture /retreats-events (390×844) : 2626 ms depuis le premier octet
- Ouverture /soul-portraits (390×844) : 2648 ms depuis le premier octet

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
