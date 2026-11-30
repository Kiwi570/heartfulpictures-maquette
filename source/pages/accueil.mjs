/* Accueil : le cercle. Ses photos s'assoient en cercle autour du nom (effet « cercle »), des braises montent
   dans l'ouverture (« braises »), puis manifeste, quatre façons de travailler, index des rassemblements avec
   leur photo (« index-photo »), témoignages, la marche (section claire), Sofie, appel final (section claire). */
import { html } from '../../outils/gabarit.mjs';
import { photo, cercle, ouvrir } from '../gabarits/photos.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ev/39-960.webp' };

const CERCLE = ['ev/32', 'ev/57', 'portraits/sp7', 'ev/33', 'ev/24', 'divers/hp3', 'ev/50', 'ev/30', 'ev/53', 'ev/61', 'ev/54', 'ev/48'];
const CENTRE = ['portraits/sp4', 'portraits/sp0', 'divers/hp2', 'ev/59'];

export default (c) => {
  const T = c.donnees.temoignages;
  const R = c.donnees.rassemblements;
  return html`
<section class="hero" id="debut">
  <canvas class="braises" data-effet="braises" aria-hidden="true"></canvas>
  <div class="hero-texte">
    <p class="surtitre hero-anim" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap" data-ouverture-titre><span class="ligne-masque"><span class="hero-ligne">${c.tb('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre2')}</span></span></h1>
    <p class="hero-intro hero-anim" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions hero-anim" data-anime="gsap">
      ${c.lien('contact', { ancre: 'write', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="#gatherings">${c.t('accueil.hero.secondaire')}</a>
      <p class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</p>
    </div>
  </div>
  <div class="hero-cercle">${cercle(c, CERCLE, CENTRE)}</div>
</section>

<section class="manifeste conteneur" id="why">
  <div class="manifeste-texte">
    <p class="surtitre" data-anime>${c.t('accueil.manifeste.surtitre')}</p>
    <blockquote class="manifeste-citation" data-anime="mots"><p>${c.t('accueil.manifeste.citation')}</p></blockquote>
    <p class="manifeste-p" data-anime>${c.t('accueil.manifeste.texte')}</p>
  </div>
  ${ouvrir(c, 'ev/39', 'manifeste', photo(c, 'ev/39', { alt: c.s('accueil.manifeste.alt'), classe: 'manifeste-photo', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-anime="rideau"' }))}
</section>

<section class="travail fond-2" id="work">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('accueil.work.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.work.titre')}</h2>
    <ul class="offres" data-anime="cascade">
      <li class="offre" data-survol="incline">
        ${photo(c, 'ev/6', { ratio: '4 / 5', classe: 'offre-photo', sizes: '(max-width: 760px) 70vw, 24vw' })}
        <h3>${c.t('accueil.work.retreats.titre')}</h3>
        <p>${c.t('accueil.work.retreats.texte')}</p>
        ${c.lien('retreats-events', { classe: 'lien-fleche', texte: c.t('accueil.work.retreats.lien') })}
      </li>
      <li class="offre" data-survol="incline">
        ${photo(c, 'portraits/sp18', { ratio: '4 / 5', classe: 'offre-photo', sizes: '(max-width: 760px) 70vw, 24vw' })}
        <h3>${c.t('accueil.work.portraits.titre')}</h3>
        <p>${c.t('accueil.work.portraits.texte')}</p>
        ${c.lien('soul-portraits', { classe: 'lien-fleche', texte: c.t('accueil.work.portraits.lien') })}
      </li>
      <li class="offre" data-survol="incline">
        ${photo(c, 'divers/hp0', { ratio: '4 / 5', classe: 'offre-photo', sizes: '(max-width: 760px) 70vw, 24vw' })}
        <h3>${c.t('accueil.work.weddings.titre')}</h3>
        <p>${c.t('accueil.work.weddings.texte')}</p>
        ${c.lien('love-weddings', { classe: 'lien-fleche', texte: c.t('accueil.work.weddings.lien') })}
      </li>
      <li class="offre" data-survol="incline">
        ${photo(c, 'nature/n17', { ratio: '4 / 5', classe: 'offre-photo', sizes: '(max-width: 760px) 70vw, 24vw' })}
        <h3>${c.t('accueil.work.nature.titre')}</h3>
        <p>${c.t('accueil.work.nature.texte')}</p>
        ${c.lien('contact', { ancre: 'write', params: 'sujet=travel', classe: 'lien-fleche', texte: c.t('accueil.work.nature.lien') })}
      </li>
    </ul>
  </div>
</section>

<section class="rassemblements conteneur" id="gatherings">
  <div class="rassemblements-tete">
    <p class="surtitre" data-anime>${c.t('accueil.gatherings.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.gatherings.titre')}</h2>
    <p class="texte-doux" data-anime>${c.t('accueil.gatherings.texte')}</p>
  </div>
  <div class="index">
    <ol class="index-liste" data-index>
      ${R.map((r, i) => html`<li class="index-ligne${i === 0 ? ' actif' : ''}" data-photo="${i}">
        ${c.lien('retreats-events', { ancre: r.cle, classe: 'index-lien', texte: html`<span class="index-num">${String(i + 1).padStart(2, '0')}</span><span class="index-nom">${r.nom}</span><span class="index-annee">${r.annee ? `${r.annee} · ` : ''}${r.photos.length} ${c.s('retreats.photos')}</span>` })}
        ${photo(c, r.couverture, { classe: 'index-mini', sizes: '96px', alt: '' })}
      </li>`)}
    </ol>
    <div class="index-cadre" data-effet="index-photo" aria-hidden="true">
      ${R.map((r, i) => photo(c, r.couverture, { classe: `index-photo${i === 0 ? ' actif' : ''}`, sizes: '(max-width: 1100px) 40vw, 440px', alt: '' }))}
    </div>
  </div>
  <p class="rassemblements-pied" data-anime>${c.lien('retreats-events', { classe: 'bouton bouton--contour', texte: c.t('accueil.gatherings.lien') })}</p>
</section>

<section class="mots fond-2" id="words">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('accueil.mots.surtitre')}</p>
    <h2 class="titre-section mots-titre" data-anime="lignes">${c.tb('accueil.mots.titre')}</h2>
    <figure class="mot-grand" data-anime>
      ${photo(c, T.steven.photo, { ratio: '4 / 3', classe: 'mot-grand-photo', sizes: '(max-width: 760px) 92vw, 34vw', alt: '' })}
      <div>
        <blockquote><p>“${T.steven.texte}”</p></blockquote>
        <figcaption><strong>${T.steven.auteur}</strong><span>${T.steven.contexte}</span></figcaption>
      </div>
    </figure>
    <div class="mots-grille" data-anime="cascade">
      ${['mystical', 'gwendolyn'].map((k) => html`<figure class="mot">
        ${photo(c, T[k].photo, { ratio: '4 / 3', classe: 'mot-photo', sizes: '(max-width: 760px) 40vw, 16vw', alt: '' })}
        <div>
          <blockquote><p>“${T[k].texte}”</p></blockquote>
          <p class="mot-original" lang="nl" data-typo-ignorer>${T[k].original}</p>
          <figcaption><strong>${T[k].auteur}</strong><span>${T[k].contexte} · ${c.t('commun.traduit')}</span></figcaption>
        </div>
      </figure>`)}
    </div>
  </div>
</section>

<section class="marche clair" id="walk">
  <div class="conteneur marche-grille">
    <div class="marche-tete">
      <p class="surtitre" data-anime>${c.t('accueil.marche.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.marche.titre')}</h2>
      <p data-anime>${c.t('accueil.marche.texte')}</p>
      <p data-anime>${c.lien('soul-portraits', { classe: 'bouton', texte: c.t('accueil.marche.lien') })}</p>
      <div class="marche-photos">
        ${photo(c, 'portraits/sp9', { classe: 'marche-photo marche-photo--1', sizes: '(max-width: 760px) 60vw, 22vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        ${photo(c, 'nature/n2', { classe: 'marche-photo marche-photo--2', sizes: '(max-width: 760px) 45vw, 16vw', attrs: 'data-fx="parallaxe" data-fx-force="14"' })}
      </div>
    </div>
    <div class="marche-chemin">
      <svg class="chemin" viewBox="0 0 40 600" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M20 4 C 34 80, 6 160, 20 240 S 34 400, 20 480 S 8 560, 20 596" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/><path data-fx-trait d="M20 4 C 34 80, 6 160, 20 240 S 34 400, 20 480 S 8 560, 20 596" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      <ol class="etapes" data-anime="cascade">
        ${[1, 2, 3, 4].map((n) => html`<li class="etape"><span class="etape-num">${n}</span><h3>${c.t(`accueil.marche.e${n}t`)}</h3><p>${c.t(`accueil.marche.e${n}`)}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="sofie conteneur" id="sofie">
  <div class="sofie-photo">
    ${photo(c, 'divers/sofie', { alt: c.s('accueil.sofie.alt'), classe: 'polaroid', sizes: '(max-width: 760px) 80vw, 380px', attrs: 'data-fx="vitesse" data-fx-force="4"' })}
  </div>
  <div class="sofie-texte">
    <p class="surtitre" data-anime>${c.t('accueil.sofie.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.sofie.titre')}</h2>
    <p data-anime>${c.t('accueil.sofie.texte1')}</p>
    <p data-anime>${c.t('accueil.sofie.texte2')}</p>
    <dl class="parcours" data-anime="cascade">
      <div><dt>${c.t('accueil.sofie.p1a')}</dt><dd>${c.t('accueil.sofie.p1')}</dd></div>
      <div><dt>${c.t('accueil.sofie.p2a')}</dt><dd>${c.t('accueil.sofie.p2')}</dd></div>
      <div><dt>${c.t('accueil.sofie.p3a')}</dt><dd>${c.t('accueil.sofie.p3')}</dd></div>
    </dl>
    <p class="clients" data-anime><strong>${c.t('accueil.sofie.clientsTitre')}</strong> · ${c.t('accueil.sofie.clients')}</p>
  </div>
</section>

<div class="aime" aria-label="${c.s('accueil.sofie.aimeTitre')}" role="group">
  <p class="aime-titre">${c.t('accueil.sofie.aimeTitre')}</p>
  <div class="aime-ruban" id="aime" data-boucle-css data-ruban data-effet="ruban-aime"><p><span>${c.t('accueil.sofie.aime')}</span> <span aria-hidden="true">${c.t('accueil.sofie.aime')}</span></p></div>
  <button type="button" class="ruban-pause" data-pause-pour="aime" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
</div>

<section class="fin clair" id="fin">
  <div class="conteneur fin-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.fin.titre')}</h2>
      <p data-anime>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'write', classe: 'bouton', texte: c.t('commun.ecrire'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener">${c.t('commun.whatsapp')} ${c.site.contact.telephone}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
      </p>
    </div>
    ${ouvrir(c, 'ev/46', 'fin', photo(c, 'ev/46', { classe: 'fin-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' }))}
  </div>
</section>
`;
};
