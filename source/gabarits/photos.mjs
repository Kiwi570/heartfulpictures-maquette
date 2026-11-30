/* Photos de Sofie : toujours à leur proportion d'origine (jamais recadrées), sauf demande explicite (ratio).
   Le texte alternatif et le cadrage viennent de donnees/images.json (pipeline de la bibliothèque). */
import { html } from '../../outils/gabarit.mjs';

export function photo(c, nom, o = {}) {
  const i = c.donnees.images[nom];
  if (!i) throw new Error(`Photo absente de donnees/images.json : ${nom}`);
  const alt = (o.alt ?? i.alt).replace(/ \(\d+\)$/, '');
  const ratio = o.ratio === false ? undefined : (o.ratio || (i.ratio || '').replace(':', ' / ')) || undefined;
  const fig = c.media({ nom, alt, cadrage: o.cadrage || i.cadrage || '50% 50%', ratio, sizes: o.sizes || '(max-width: 760px) 50vw, 30vw', classe: o.classe || '', attrs: o.attrs || '', priorite: !!o.priorite, legende: o.legende });
  if (!o.rangee) return fig;
  const [w, h] = (i.ratio || '3:2').split(':').map(Number);
  return html`<div class="rangee-case" style="--r:${(w / h).toFixed(3)}">${fig}</div>`;
}

/* Rangées justifiées : chaque photo garde sa proportion, les rangées ont la même hauteur. */
export function rangees(c, noms, o = {}) {
  return html`<div class="rangees" data-anime="cascade">${noms.map((n) => photo(c, n, { sizes: o.sizes || '(max-width: 760px) 60vw, 36vw', rangee: true }))}</div>`;
}

/* Le cercle de l'accueil : douze photos posées en anneau (effet « cercle » de site.js). */
export function cercle(c, noms, libelle) {
  return html`<div class="cercle" data-effet="cercle" data-iris-centre="disque" role="img" aria-label="${libelle}">
  <div class="cercle-inclinaison">
    <div class="cercle-anneau">
      ${noms.map((n, i) => html`<div class="cercle-place" style="--i:${i};--n:${noms.length}">${photo(c, n, { ratio: '3 / 4', sizes: '(max-width: 760px) 22vw, 140px', classe: 'cercle-photo', alt: '', priorite: i < 6 })}</div>`)}
    </div>
  </div>
  <span class="cercle-coeur" aria-hidden="true"></span>
</div>`;
}
