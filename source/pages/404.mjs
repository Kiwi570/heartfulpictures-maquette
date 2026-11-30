/* Page 404 aux couleurs du site : un arbre seul dans le brouillard. */
import { html } from '../../outils/gabarit.mjs';
import { photo } from '../gabarits/photos.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="conteneur introuvable" id="debut">
  <div>
    <h1 class="page-titre" data-anime="gsap" data-ouverture-titre><span class="ligne-masque"><span>${c.tb('introuvable.titre')}</span></span></h1>
    <p class="introuvable-texte page-anim" data-anime="gsap" data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="page-anim" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
  ${photo(c, 'nature/n24', { alt: c.s('introuvable.alt'), sizes: '(max-width: 760px) 92vw, 46vw', priorite: true, attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
</section>
`;
