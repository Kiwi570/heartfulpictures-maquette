# Rapport d’audit

Projet : `heartfulpictures-maquette` · 30/11/2026 18:17:23 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **16 échec(s)**
- Passe : `20261130-170047-standard` · version ?v=2
- Échecs : **16**
- À regarder : **7**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (4), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), parcours du projet (1), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (8), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### zone tactile sous 44 px (12)

- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(1) > a.ouvre « Open the photo: RiseUp Festival 2024, photograph b » — 37 × 43 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(2) > a.ouvre « Open the photo: Shamballah Vision Festival 2025, p » — 40 × 45 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(3) > a.ouvre « Open the photo: Young woman in lamplight » — 37 × 43 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(4) > a.ouvre « Open the photo: RiseUp Festival 2024, photograph b » — 40 × 45 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(5) > a.ouvre « Open the photo: RiseUp Festival 2024, photograph b » — 37 × 43 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(6) > a.ouvre « Open the photo: Girl with a jewelled headband » — 40 × 45 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(7) > a.ouvre « Open the photo: Shamballah Vision Festival 2025, p » — 37 × 43 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(8) > a.ouvre « Open the photo: Filia Festival 2025, photograph by » — 40 × 45 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(9) > a.ouvre « Open the photo: Mother-daughter shoot at Filia Fes » — 37 × 43 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(10) > a.ouvre « Open the photo: Mother-daughter shoot at Filia Fes » — 40 × 45 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(11) > a.ouvre « Open the photo: RiseUp Festival 2024, photograph b » — 37 × 43 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.cercle-inclinaison > div.cercle-anneau:nth-of-type(1) > div.cercle-place:nth-of-type(12) > a.ouvre « Open the photo: Shamballah Vision Festival 2025, p » — 40 × 45 px _(320×568 normal, 320×568 sansJs)_

### ouverture : élément qui apparaît puis disparaît (4)

- **ouverture : élément qui apparaît puis disparaît** — `/` — div.cercle-inclinaison > div.cercle-centre > figure.media.centre-photo _(1366×768 film, 390×844 film)_
- **ouverture : élément qui apparaît puis disparaît** — `/` — figure.media.centre-photo > picture > img _(1366×768 film, 390×844 film)_
- **ouverture : élément qui apparaît puis disparaît** — `/soul-portraits` — div.regard > div.regard-cercle > figure.media.regard-photo _(1366×768 film, 390×844 film)_
- **ouverture : élément qui apparaît puis disparaît** — `/soul-portraits` — figure.media.regard-photo > picture > img « Smiling girl with blue eyes » _(1366×768 film, 390×844 film)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (7.0 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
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

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /contact, /retreats-events, /soul-portraits.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2641 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2594 ms depuis le premier octet
- Ouverture /retreats-events (1366×768) : 2547 ms depuis le premier octet
- Ouverture /soul-portraits (1366×768) : 2627 ms depuis le premier octet
- Ouverture / (390×844) : 2698 ms depuis le premier octet
- Ouverture /contact (390×844) : 2562 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /retreats-events (390×844) : 2649 ms depuis le premier octet
- Ouverture /soul-portraits (390×844) : 2575 ms depuis le premier octet
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 342 images d’intro, 19 de voile et 115 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /love-weddings : aucune section épinglée ou plein écran.
- Tient dans l'écran /retreats-events : aucune section épinglée ou plein écran.
- Tient dans l'écran /soul-portraits : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 293, tâche la plus longue 70 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 130, tâche la plus longue 0 ms
- Fluidité /retreats-events 1366×768 (molette) : 0 % d'images lentes sur 299, tâche la plus longue 0 ms
- Fluidité /soul-portraits 1366×768 (molette) : 0 % d'images lentes sur 233, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1435, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /retreats-events 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /soul-portraits 390×844 (doigt) : 0 % d'images lentes sur 1356, tâche la plus longue 0 ms
- Vitesse / : 0.67 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /love-weddings : 0.69 s de calcul au chargement (téléphone ralenti).
- Vitesse /retreats-events : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /soul-portraits : 0.55 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/soul-portraits --seulement=fichiers,mesures,films
```
