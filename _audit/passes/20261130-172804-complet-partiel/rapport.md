# Rapport d’audit

Projet : `heartfulpictures-maquette` · 30/11/2026 18:33:59 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261130-172804-complet-partiel` · version ?v=2
- Échecs : **1**
- À regarder : **0**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-170047-standard | standard | toutes | toutes | 16 | 7 | 1 | échecs |
| 20261130-171947-standard-cible-partiel | standard | /,/soul-portraits,/retreats-events | fichiers, mesures, films, parcours, mouvement | 1 | 2 | 0 | échecs |
| **20261130-172804-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 1 | 0 | 0 | échecs |

## Échecs

### texte coupé (1)

- **texte coupé** — `/` — section#debut > div.hero-cercle:nth-of-type(2) > div.cercle > button.cercle-aide « SPIN THE CIRCLE · OPEN THE PHOTOS » — coupé par section#debut « SOFIE LUYTEN · PHOTOGRAPHER · FLANDERS HeArtful pi » _(844×390 normal, 844×390 sansWebgl)_

## À regarder

Rien.

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /love-weddings : aucune section épinglée ou plein écran.
- Tient dans l'écran /retreats-events : aucune section épinglée ou plein écran.
- Tient dans l'écran /soul-portraits : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/ --seulement=fichiers,mesures
```
