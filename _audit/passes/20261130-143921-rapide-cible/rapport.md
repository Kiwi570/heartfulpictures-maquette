# Rapport d’audit

Projet : `heartfulpictures-maquette` · 30/11/2026 15:52:33 · 13 min · 5 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /retreats-events,/soul-portraits,/love-weddings,/contact,/404

## Résumé

- Statut : **16 échec(s)**
- Passe : `20261130-143921-rapide-cible` · version ?v=1
- Échecs : **16**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (30), films d’ouverture (8), films de transition (8), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (9), liens vers la page en cours (4), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (8), souris immobile (4), vitesse (4), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-142732-rapide-cible | rapide | / | toutes | 12 | 12 | 1 | échecs |
| **20261130-143921-rapide-cible** (celle-ci) | rapide | /retreats-events,/soul-portraits,/love-weddings,/contact,/404 | toutes | 16 | 10 | 1 | échecs |

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-en.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-en.jpg
- **image de partage** — `love-weddings.html` — fichier introuvable : /assets/partage/love-weddings-en.jpg
- **image de partage** — `retreats-events.html` — fichier introuvable : /assets/partage/retreats-events-en.jpg
- **image de partage** — `soul-portraits.html` — fichier introuvable : /assets/partage/soul-portraits-en.jpg

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div > p.page-intro.page-anim:nth-of-type(1) « The page you are looking for does not exist. Let’s » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/retreats-events` — div.conteneur.page-tete-texte:nth-of-type(1) > div.page-anim:nth-of-type(2) > div.page-actions > p.info-cle « Reasonable or negotiable prices, especially for no » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/soul-portraits` — div:nth-of-type(1) > div.page-anim > div.page-actions > p.info-cle « Longer portrait shoots, starting with a walk » _(320×568 sansJs)_

### photo faible affichée en grand (7)

- **photo faible affichée en grand** — `/404` — section#debut > figure.media > picture > img « A lone tree in the fog » — nature/n24 (5/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/love-weddings` — div > figure.media.approche-mains > picture > img « The bride’s hands on her dress » — mariage/w7 (4/5, faible, 31 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/love-weddings` — div.rangee-case:nth-of-type(12) > figure.media > picture > img « Kiss in front of a wood pile » — mariage/w16 (4/5, faible, 34 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/retreats-events` — div.rangee-case:nth-of-type(5) > figure.media > picture > img « Filia Festival 2025, photograph by Sofie Luyten » — ev/65 (4/5, faible, 34 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/soul-portraits` — div.rangee-case:nth-of-type(1) > figure.media > picture > img « Young woman in lamplight » — portraits/sp7 (5/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/soul-portraits` — div.rangee-case:nth-of-type(3) > figure.media > picture > img « Black and white portrait of a young man » — portraits/sp10 (4/5, faible, 34 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/soul-portraits` — div.rangee-case:nth-of-type(7) > figure.media > picture > img « Mother touching her daughter’s hair » — portraits/sp9 (4/5, faible, 31 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/retreats-events` — div.conteneur.page-tete-texte:nth-of-type(1) > div.page-anim:nth-of-type(2) > div.page-actions > a.bouton « Tell me about your event » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (1)

- **section sans visuel** — `/retreats-events` — section#why « WHY THESE EVENTS A movement I fully support Very r » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 1366×768 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/contact` — à 84 ms (différence 20 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (7.0 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/love-weddings` — écran différent à la même position après rechargement (13.0 %), voir comparaisons/rechargement-love-weddings-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/soul-portraits` — écran différent à la même position après rechargement (8.7 %), voir comparaisons/rechargement-soul-portraits-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 0 étape(s) notée(s), 0 min de travail, 0 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /contact, /love-weddings, /retreats-events, /soul-portraits.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /contact (1366×768) : 2549 ms depuis le premier octet
- Ouverture /love-weddings (1366×768) : 2569 ms depuis le premier octet
- Ouverture /retreats-events (1366×768) : 2577 ms depuis le premier octet
- Ouverture /soul-portraits (1366×768) : 2563 ms depuis le premier octet
- Ouverture /contact (390×844) : 2568 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /love-weddings (390×844) : 2549 ms depuis le premier octet
- Ouverture /retreats-events (390×844) : 2560 ms depuis le premier octet
- Ouverture /soul-portraits (390×844) : 2555 ms depuis le premier octet
- Bords de l’écran : 350 images d’intro, 14 de voile et 88 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /love-weddings : aucune section épinglée ou plein écran.
- Tient dans l'écran /retreats-events : aucune section épinglée ou plein écran.
- Tient dans l'écran /soul-portraits : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 139, tâche la plus longue 0 ms
- Fluidité /love-weddings 1366×768 (molette) : 0 % d'images lentes sur 394, tâche la plus longue 0 ms
- Fluidité /retreats-events 1366×768 (molette) : 0 % d'images lentes sur 799, tâche la plus longue 0 ms
- Fluidité /soul-portraits 1366×768 (molette) : 0 % d'images lentes sur 343, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /love-weddings 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /retreats-events 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /soul-portraits 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Vitesse /contact : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /love-weddings : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /retreats-events : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /soul-portraits : 0.49 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
