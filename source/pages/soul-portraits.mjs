/* Soul-portraits : ouverture scindée, le portrait s'ouvre d'un cercle autour du visage (« regard »),
   puis ce qu'est un portrait d'âme (section claire), la galerie, les enfants en bande qui glisse, l'appel. */
import { html } from '../../outils/gabarit.mjs';
import { photo, planche, ouvrir } from '../gabarits/photos.mjs';

export const page = { cle: 'soul-portraits', fichier: 'soul-portraits', imagePartage: 'portraits/sp4-1280.webp' };

const GALERIE = ['portraits/sp7', 'portraits/sp10', 'portraits/sp18', 'portraits/sp8', 'portraits/sp11', 'portraits/sp23', 'portraits/sp12', 'portraits/sp6', 'portraits/sp2', 'divers/hp2', 'portraits/sp14', 'portraits/sp24', 'portraits/sp25'];
const REGARD = ['portraits/sp4', 'portraits/sp0', 'portraits/sp3'];
const ENFANTS = ['portraits/sp22', 'portraits/sp13', 'portraits/sp21', 'portraits/sp16', 'divers/hp3', 'portraits/sp19', 'portraits/sp20', 'portraits/sp15'];

export default (c) => html`
<section class="page-ouverture conteneur ouverture-portraits" id="debut">
  <div>
    <p class="surtitre page-anim" data-anime="gsap">${c.t('portraits.surtitre')}</p>
    <h1 class="page-titre" data-anime="gsap" data-ouverture-titre><span class="ligne-masque"><span>${c.t('portraits.titre1')}</span></span><span class="ligne-masque"><span>${c.tb('portraits.titre2')}</span></span></h1>
    <div class="page-anim" data-anime="gsap">
      <p class="page-intro">${c.t('portraits.texte')}</p>
      <div class="page-actions">
        ${c.lien('contact', { ancre: 'write', params: 'sujet=portrait', classe: 'bouton', texte: c.t('portraits.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <p class="info-cle" data-info-cle>${c.t('portraits.info')}</p>
      </div>
    </div>
  </div>
  <div class="regard" data-effet="regard" data-iris-centre>
    <div class="regard-cercle">
      ${REGARD.map((n, i) => photo(c, n, { classe: `regard-photo${i === 0 ? ' actif' : ''}`, ratio: false, sizes: '(max-width: 760px) 92vw, 46vw', priorite: i === 0 }))}
    </div>
    <span class="regard-anneau" aria-hidden="true"></span>
  </div>
</section>

<section class="texte-clair clair" id="what">
  <div class="conteneur deux-colonnes">
    <div>
      <p class="surtitre" data-anime>${c.t('portraits.offre.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('portraits.offre.titre')}</h2>
      ${photo(c, 'portraits/sp9', { sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    </div>
    <div class="offre-paragraphes" data-anime="cascade">
      <p>${c.t('portraits.offre.texte1')}</p>
      <p>${c.t('portraits.offre.texte2')}</p>
      <p>${c.t('portraits.offre.texte3')}</p>
    </div>
  </div>
</section>

<section class="bloc conteneur" id="portraits">
  <p class="surtitre" data-anime>${c.t('portraits.galerie.surtitre')}</p>
  <h2 class="titre-section" data-anime="lignes">${c.tb('portraits.galerie.titre')}</h2>
  ${planche(c, GALERIE, 'portraits')}
</section>

<section class="enfants fond-2" id="children">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('portraits.enfants.surtitre')}</p>
    <blockquote class="enfants-citation" data-anime="mots"><p>${c.t('portraits.enfants.citation')}</p></blockquote>
    <p class="texte-doux" data-anime>${c.t('portraits.enfants.suite')}</p>
  </div>
  <div class="bande" data-effet="bande-film" data-sens="1">
    <div class="bande-piste">${ENFANTS.map((n) => ouvrir(c, n, 'enfants', photo(c, n, { sizes: '(max-width: 760px) 50vw, 24vw' })))}</div>
  </div>
</section>

<section class="fin clair" id="fin">
  <div class="conteneur fin-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.tb('portraits.fin.titre')}</h2>
      <p data-anime>${c.t('portraits.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'write', params: 'sujet=portrait', classe: 'bouton', texte: c.t('portraits.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener">${c.t('commun.whatsapp')} ${c.site.contact.telephone}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
      </p>
    </div>
    ${ouvrir(c, 'portraits/sp17', 'fin', photo(c, 'portraits/sp17', { classe: 'fin-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' }))}
  </div>
</section>
`;
