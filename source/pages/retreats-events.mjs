/* Retreats & Events : grand titre puis bande de photos qui glisse au défilement (« bande-film »),
   pourquoi ces événements, puis quatorze cartes : chacune ouvre les photos de son rassemblement en plein écran
   (visionneuse). Sans JavaScript, les vignettes de chaque rassemblement restent visibles sous sa carte. */
import { html } from '../../outils/gabarit.mjs';
import { photo, ouvrir, grande } from '../gabarits/photos.mjs';

export const page = { cle: 'retreats-events', fichier: 'retreats-events', imagePartage: 'ev/23-960.webp' };

const BANDE = ['ev/23', 'ev/57', 'ev/6', 'ev/32', 'ev/45', 'ev/26', 'ev/19', 'ev/65', 'ev/33', 'ev/3', 'ev/21', 'ev/61'];

function carte(c, r, i, T) {
  const t = r.temoignage ? T[r.temoignage] : null;
  const legende = `${r.nom}${r.annee ? ` ${r.annee}` : ''}`;
  return html`<li class="carte-ev" id="${r.cle}">
  <div class="carte-ev-corps" data-anime>
    <a class="carte-ev-lien" href="${grande(c, r.photos[0])}" data-ouvre-groupe="${r.cle}" data-sans-transition aria-label="${c.s('retreats.liste.voir')}: ${legende}">
      ${photo(c, r.couverture, { ratio: '4 / 5', classe: 'carte-ev-photo', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 45vw, 30vw', alt: '' })}
      <span class="carte-ev-nombre">${r.photos.length} ${c.t('retreats.photos')}</span>
    </a>
    <div class="carte-ev-texte">
      <span class="carte-ev-num">${r.cle === 'more' ? '+' : String(i + 1).padStart(2, '0')}</span>
      <h3>${r.nom}</h3>
      ${r.annee ? html`<p class="carte-ev-annee">${r.annee}</p>` : ''}
      ${t ? html`<blockquote class="carte-ev-mot"><p>“${t.extrait}”</p><footer>${t.auteur}${t.original ? html` · ${c.t('retreats.liste.traduit')}` : ''}</footer></blockquote>` : ''}
    </div>
    <ul class="carte-ev-photos" aria-label="${c.s('retreats.liste.photosDe')} ${legende}">
      ${r.photos.map((n) => html`<li>${ouvrir(c, n, r.cle, photo(c, n, { ratio: '1 / 1', sizes: '120px' }), { legende })}</li>`)}
    </ul>
  </div>
</li>`;
}

export default (c) => {
  const R = c.donnees.rassemblements;
  const T = c.donnees.temoignages;
  const A = c.donnees['rassemblements-autres'];
  const plus = { cle: 'more', nom: c.s('retreats.plus.titre'), annee: '', temoignage: null, couverture: A.couverture, photos: [...A.plus, ...A.intro] };
  return html`
<section class="page-ouverture ouverture-retraites" id="debut">
  <div class="conteneur page-tete-texte">
    <div>
      <p class="surtitre page-anim" data-anime="gsap">${c.t('retreats.surtitre')}</p>
      <h1 class="page-titre" data-anime="gsap" data-ouverture-titre><span class="ligne-masque"><span>${c.t('retreats.titre1')}</span></span><span class="ligne-masque"><span>${c.tb('retreats.titre2')}</span></span></h1>
    </div>
    <div class="page-anim" data-anime="gsap">
      <p class="page-intro">${c.t('retreats.texte')}</p>
      <div class="page-actions">
        ${c.lien('contact', { ancre: 'write', params: 'sujet=event', classe: 'bouton', texte: c.t('retreats.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <p class="info-cle" data-info-cle>${c.t('retreats.info')}</p>
      </div>
    </div>
  </div>
  <div class="bande" data-effet="bande-film" data-iris-centre>
    <div class="bande-piste">${BANDE.map((n, i) => ouvrir(c, n, 'bande', photo(c, n, { sizes: '(max-width: 760px) 40vw, 22vw', priorite: i < 5 })))}</div>
  </div>
</section>

<section class="bloc fond-2" id="why">
  <div class="conteneur deux-colonnes">
    <div>
      <p class="surtitre" data-anime>${c.t('retreats.pourquoi.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('retreats.pourquoi.titre')}</h2>
      <p class="texte-doux" data-anime>${c.t('retreats.pourquoi.texte')}</p>
      <p class="prix-note" data-anime><strong>${c.t('retreats.pourquoi.prix')}</strong><span>${c.t('retreats.pourquoi.prixDetail')}</span></p>
    </div>
    ${ouvrir(c, 'ev/41', 'pourquoi', photo(c, 'ev/41', { sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-anime="rideau"' }), { classe: 'pourquoi-lien' })}
  </div>
</section>

<section class="bloc conteneur" id="gatherings">
  <div class="cartes-tete">
    <p class="surtitre" data-anime>${c.t('retreats.liste.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.tb('retreats.liste.titre')}</h2>
    <p class="texte-doux" data-anime>${c.t('retreats.liste.texte')}</p>
  </div>
  <ul class="cartes-ev">
    ${R.map((r, i) => carte(c, r, i, T))}
    ${carte(c, plus, R.length, T)}
  </ul>
</section>

<section class="fin clair" id="fin">
  <div class="conteneur fin-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.tb('retreats.fin.titre')}</h2>
      <p data-anime>${c.t('retreats.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'write', params: 'sujet=event', classe: 'bouton', texte: c.t('retreats.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener">${c.t('commun.whatsapp')} ${c.site.contact.telephone}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
      </p>
    </div>
    ${ouvrir(c, 'ev/15', 'fin', photo(c, 'ev/15', { classe: 'fin-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' }))}
  </div>
</section>
`;
};
