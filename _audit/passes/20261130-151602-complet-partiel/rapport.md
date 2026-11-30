# Rapport d’audit

Projet : `heartfulpictures-maquette` · 30/11/2026 16:21:58 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261130-151602-complet-partiel` · version ?v=1
- Échecs : **4**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-142732-rapide-cible | rapide | / | toutes | 12 | 12 | 1 | échecs |
| 20261130-143921-rapide-cible | rapide | /retreats-events,/soul-portraits,/love-weddings,/contact,/404 | toutes | 16 | 10 | 1 | échecs |
| 20261130-145455-standard | standard | toutes | toutes | 0 | 8 | 2 | INCOMPLET |
| 20261130-151409-standard-partiel | standard | toutes | fichiers, films | 0 | 1 | 0 | complet |
| **20261130-151602-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 4 | 1 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions.hero-anim > p.hero-info « Freelance photographer since 2006 » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/soul-portraits` — div:nth-of-type(1) > div.page-anim > div.page-actions > p.info-cle « Longer portrait shoots, starting with a walk » _(1000×560 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/love-weddings` — section#debut > div.rapprochement:nth-of-type(2) > figure.media.rapprochement-droite:nth-of-type(3) — page large de 850 px pour un écran de 844 px _(844×390 normal, 844×390 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/soul-portraits` — div:nth-of-type(1) > div.page-anim > div.page-actions > a.bouton « Book a soul-portrait » _(1000×560 sansJs)_

## À regarder

### section sans visuel (1)

- **section sans visuel** — `/retreats-events` — section#why « WHY THESE EVENTS A movement I fully support Very r » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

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
node _audit/audit.mjs --complet --pages=/,/love-weddings,/soul-portraits --seulement=fichiers,mesures
```
