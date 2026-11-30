/* Retreats & Events : grand titre puis bande de photos qui glisse au défilement (« bande-film »),
   puis les quatorze rassemblements, chacun avec ses photos à leur proportion d'origine et son témoignage. */
import { html } from '../../outils/gabarit.mjs';
import { photo, rangees } from '../gabarits/photos.mjs';

export const page = { cle: 'retreats-events', fichier: 'retreats-events', imagePartage: 'ev/23-960.webp' };

const BANDE = ['ev/23', 'ev/56', 'ev/6', 'ev/55', 'ev/45', 'ev/27', 'ev/16', 'ev/62', 'ev/33', 'ev/3', 'ev/22'];

export default (c) => {
  const R = c.donnees.rassemblements;
  const T = c.donnees.temoignages;
  const A = c.donnees['rassemblements-autres'];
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
  <div class="bande" data-effet="bande-film" data-iris-centre role="img" aria-label="${c.s('retreats.bande')}">
    <div class="bande-piste">${BANDE.map((n, i) => photo(c, n, { sizes: '(max-width: 760px) 40vw, 22vw', alt: '', priorite: i < 5 }))}</div>
  </div>
</section>

<section class="bloc fond-2" id="why">
  <div class="conteneur deux-colonnes">
    <div>
      <p class="surtitre" data-anime>${c.t('retreats.pourquoi.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('retreats.pourquoi.titre')}</h2>
      <p class="prix-note" data-anime><strong>${c.t('retreats.pourquoi.prix')}</strong><span>${c.t('retreats.pourquoi.prixDetail')}</span></p>
      ${photo(c, 'ev/7', { classe: 'pourquoi-photo', sizes: '(max-width: 760px) 80vw, 360px', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    </div>
    <div class="texte-large">
      <p data-anime>${c.t('retreats.pourquoi.texte')}</p>
      <ul class="puces" data-anime="cascade" aria-label="${c.s('retreats.liste.aller')}">
        ${R.map((r) => html`<li><a href="#${r.cle}">${r.nom}${r.annee ? ` ${r.annee}` : ''}</a></li>`)}
      </ul>
    </div>
  </div>
</section>

${R.map((r, i) => html`<section class="rassemblement conteneur" id="${r.cle}">
  <div class="rassemblement-tete">
    <span class="rassemblement-num">${String(i + 1).padStart(2, '0')}</span>
    <h2 data-anime="lignes">${r.nom}</h2>
    <span class="rassemblement-meta">${r.annee ? `${r.annee} · ` : ''}${r.photos.length} ${c.t('retreats.photos')}</span>
  </div>
  ${r.temoignage ? html`<figure class="rassemblement-mot" data-anime>
    <blockquote><p>“${T[r.temoignage].texte}”</p></blockquote>
    ${T[r.temoignage].original ? html`<p class="mot-original" lang="nl">${T[r.temoignage].original}</p>` : ''}
    <figcaption><strong>${T[r.temoignage].auteur}</strong>${T[r.temoignage].original ? html`<span>${c.t('commun.traduit')}</span>` : ''}</figcaption>
  </figure>` : ''}
  ${rangees(c, r.photos)}
</section>`)}

<section class="rassemblement conteneur" id="more">
  <div class="rassemblement-tete">
    <span class="rassemblement-num">+</span>
    <h2 data-anime="lignes">${c.tb('retreats.plus.titre')}</h2>
    <span class="rassemblement-meta">${c.t('retreats.plus.texte')}</span>
  </div>
  ${rangees(c, [...A.plus, ...A.intro])}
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
    ${photo(c, 'ev/45', { classe: 'fin-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>
`;
};
