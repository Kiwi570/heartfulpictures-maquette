# HeArtful pictures · maquette

Maquette du futur site de Sofie Luyten (HeArtful pictures), photographe en Flandre, faite à partir de son site actuel :
https://sites.google.com/view/heartfulpictures

Adresse de la maquette : https://heartfulpictures-maquette.vercel.app

## Ce que contient la maquette (v2)

- **Accueil** : le cercle (ses photos posées en anneau autour du nom), manifeste, quatre façons de travailler ensemble, les 14 rassemblements photographiés (la photo suit le nom), trois témoignages, « Before the shoot, we go for a walk », Sofie, appel final.
- **Retreats & Events** : les 14 rassemblements du site actuel en cartes ; chaque carte ouvre ses photos en plein écran, avec son témoignage.
- **Soul-portraits** : ce qu'est un portrait d'âme, la galerie en planche contact, les enfants.
- **Love & Weddings** : l'approche « presque invisible », le mur des mariages.
- Partout : toute photo s'ouvre en grand dans une visionneuse (glisser, flèches, Échap).
- **Contact** : formulaire simulé (prérempli selon le bouton d'où l'on vient), WhatsApp, téléphone, e-mail.
- **404**.
- Pas encore reprises (v2 si Sofie le souhaite) : **Nature & Travel** (une carte de l'accueil mène au formulaire avec « travel » choisi) et **About Me** (son contenu est sur l'accueil, section « Nice to meet you »).

Site en anglais, comme le site actuel. Toutes les photos sont celles de Sofie : aucune image générée par IA.

## À fournir par Sofie (à compléter)

- Mentions légales : nom ou raison sociale, adresse, numéro d'entreprise (BCE / TVA), directeur de la publication.
- Politique de confidentialité (RGPD) : à rédiger, le lien du formulaire y renverra.
- Hébergeur : Vercel Inc., adresse à vérifier sur le site de Vercel au moment de la mise en ligne.
- **Photos en haute définition** : les fichiers stockés sur son site Google font souvent 600 à 1 200 px de large (le plus grand fait 2 000 px). Pour de grandes photos plein écran, il faudra ses exports en 2 400 px de large au moins.
- Tarifs ou fourchettes (portraits, mariages, événements) : le site actuel n'en donne aucun. La maquette reprend seulement sa phrase : prix « very reasonable or negotiable », surtout pour les événements à but non lucratif.
- Durée et déroulé d'une séance soul-portrait, d'un mariage (rien sur le site actuel).
- Réseaux sociaux (Instagram…) s'il y en a : aucun sur le site actuel.
- Vérifier le classement des photos par rassemblement : il suit l'ordre des légendes de la page Retreats & Events actuelle (légende placée sous chaque groupe). Les deux dernières photos de cette page, sans légende, sont dans « And more circles ».

## Textes : ce qui a été retouché

- Fautes corrigées dans ses textes : « This are » → « These are », « authenticaly », « Exstatic » → « ecstatic », « graduatly », « lovingful » → « loving », « Flandres » → « Flanders ».
- Témoignage de Steven : « they was a camera » → « there was a camera ».
- Témoignages en néerlandais (Mystical Mystery, Gwendolyn de De Ongetemde Stem) : gardés en version originale, avec une traduction anglaise signalée « translated from Dutch ». À faire relire par Sofie.
- La légende « Yuna P » (nom de la personne photographiée sur l'en-tête de sa page portraits) n'est pas reprise : cette photo n'est pas utilisée.

## Incohérences du site actuel

- Le nom varie : SoulPortraits, Soul-Portraits, Soul-portraits ; HeArtful pictures et HEARTFUL PICTURES.
- L'e-mail est écrit avec une espace (« sofieluyten@ hotmail.com »).
- La page d'accueil est vide (menu et coordonnées seulement).
- Une photo de mariage porte un filigrane « www.sofieluyten.be » : ce domaine existe-t-il encore ? (photo écartée de la maquette).

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), les mentions « à compléter » du pied de page.
- Garder : les crédits des photos (toutes de Sofie Luyten).

## Mettre à jour

Textes : `donnees/textes/en.json`. Rassemblements : `donnees/rassemblements.json`. Témoignages : `donnees/temoignages.json`.
Puis `node outils/generer.mjs`. Ne jamais modifier les pages `.html` à la main.
Images : `plan-images.json` puis le pipeline de la bibliothèque (`produire.mjs`).

## Sources des images

Les photos d'origine (récupérées du site actuel) ne sont pas dans le dépôt : elles sont dans `~/Downloads/heartfulpictures-recu` sur le Mac.
Pour refaire les images, copier ce dossier en `recu/` à la racine du projet, puis lancer `produire.mjs` de la bibliothèque.
