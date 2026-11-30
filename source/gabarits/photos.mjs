/* Photos de Sofie : toujours à leur proportion d'origine (jamais recadrées), sauf demande explicite (ratio).
   Le texte alternatif et le cadrage viennent de donnees/images.json (pipeline de la bibliothèque).
   Toute photo d'une galerie s'ouvre en grand dans la visionneuse (lien .ouvre vers la plus grande variante :
   sans JavaScript, le lien ouvre simplement l'image). */
import { html } from '../../outils/gabarit.mjs';

const info = (c, nom) => {
  const i = c.donnees.images[nom];
  if (!i) throw new Error(`Photo absente de donnees/images.json : ${nom}`);
  return i;
};
const ratioDe = (i) => { const [w, h] = (i.ratio || '3:2').split(':').map(Number); return w / h; };
export const grande = (c, nom) => { const i = info(c, nom); return `/assets/images/${nom}-${Math.max(...i.largeurs)}.webp`; };
const altDe = (c, nom) => info(c, nom).alt.replace(/ \(\d+\)$/, '');

export function photo(c, nom, o = {}) {
  const i = info(c, nom);
  const alt = o.alt ?? altDe(c, nom);
  const ratio = o.ratio === false ? undefined : (o.ratio || (i.ratio || '').replace(':', ' / ')) || undefined;
  return c.media({ nom, alt, cadrage: o.cadrage || i.cadrage || '50% 50%', ratio, sizes: o.sizes || '(max-width: 760px) 50vw, 30vw', classe: o.classe || '', attrs: o.attrs || '', priorite: !!o.priorite, legende: o.legende });
}

/* Lien qui ouvre la photo dans la visionneuse (groupe = suite de photos qu'on parcourt). */
export function ouvrir(c, nom, groupe, contenu, o = {}) {
  const legende = o.legende || altDe(c, nom);
  return html`<a class="ouvre${o.classe ? ' ' + o.classe : ''}" href="${grande(c, nom)}" data-groupe="${groupe}" data-legende="${legende}" data-sans-transition aria-label="${c.s('commun.ouvrirPhoto')}: ${legende}">${contenu}</a>`;
}

/* Planche contact régulière : 4, 3 ou 2 colonnes ; une case par photo verticale, deux par photo horizontale. */
export function planche(c, noms, groupe, o = {}) {
  return html`<div class="planche" data-anime="cascade">${noms.map((n) => {
    const r = ratioDe(info(c, n));
    const forme = r >= 1.2 ? 'h' : 'v';
    return ouvrir(c, n, groupe, photo(c, n, { ratio: false, sizes: forme === 'h' ? '(max-width: 760px) 92vw, 50vw' : '(max-width: 760px) 46vw, 25vw' }), { classe: `case case--${forme}`, legende: o.legende });
  })}</div>`;
}

/* Le cercle de l'accueil : douze photos posées en anneau qu'on fait tourner à la main (effet « cercle »),
   et un grand portrait au centre qui change toutes les trois secondes. */
export function cercle(c, noms, centre) {
  return html`<div class="cercle" data-effet="cercle" data-iris-centre="disque" data-grille="manipuler">
  <div class="cercle-inclinaison">
    <div class="cercle-anneau">
      ${noms.map((n, i) => html`<div class="cercle-place" style="--i:${i};--n:${noms.length}" data-groupe="cercle" data-src="${grande(c, n)}" data-legende="${altDe(c, n)}">${photo(c, n, { ratio: '3 / 4', sizes: '(max-width: 760px) 22vw, 140px', classe: 'cercle-photo', alt: altDe(c, n), priorite: i < 6 })}</div>`)}
    </div>
    <div class="cercle-centre" aria-hidden="true">
      ${centre.map((n, i) => photo(c, n, { ratio: '1 / 1', sizes: '(max-width: 760px) 40vw, 300px', classe: `centre-photo${i === 0 ? ' actif' : ''}`, alt: '', priorite: i === 0 }))}
    </div>
  </div>
  <button type="button" class="cercle-aide" data-ouvre-groupe="cercle">${c.t('accueil.hero.aide')}</button>
</div>`;
}
