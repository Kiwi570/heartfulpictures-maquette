/* Love & weddings : titre centré et citation, puis deux photos qui viennent se poser contre la danse du centre
   (« rapprochement »), l'approche « presque invisible », le mur des mariages, l'appel. */
import { html } from '../../outils/gabarit.mjs';
import { photo, rangees } from '../gabarits/photos.mjs';

export const page = { cle: 'love-weddings', fichier: 'love-weddings', imagePartage: 'divers/hp0-1280.webp' };

const MUR = ['mariage/w6', 'mariage/w8', 'mariage/w28', 'mariage/w19', 'mariage/w10', 'mariage/w0', 'mariage/w17', 'mariage/w21', 'mariage/w31', 'mariage/w13', 'mariage/w26', 'mariage/w16', 'mariage/w36', 'mariage/w11', 'mariage/w40', 'mariage/w12', 'mariage/w32', 'mariage/w22', 'mariage/w39', 'mariage/w9', 'mariage/w38', 'mariage/w18', 'mariage/w5'];

export default (c) => html`
<section class="page-ouverture ouverture-mariages" id="debut">
  <div class="conteneur">
    <p class="surtitre page-anim" data-anime="gsap">${c.t('mariages.surtitre')}</p>
    <h1 class="page-titre" data-anime="gsap" data-ouverture-titre><span class="ligne-masque"><span>${c.t('mariages.titre1')}</span></span><span class="ligne-masque"><span>${c.tb('mariages.titre2')}</span></span></h1>
    <div class="page-anim" data-anime="gsap">
      <p class="mariages-citation">${c.t('mariages.citation')}</p>
      <p class="page-intro">${c.t('mariages.texte')}</p>
      <div class="page-actions">
        ${c.lien('contact', { ancre: 'write', params: 'sujet=wedding', classe: 'bouton', texte: c.t('mariages.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <p class="info-cle" data-info-cle>${c.t('mariages.info')}</p>
      </div>
    </div>
  </div>
  <div class="rapprochement" data-effet="rapprochement">
    ${photo(c, 'mariage/w3', { classe: 'rapprochement-gauche', sizes: '(max-width: 760px) 30vw, 22vw' })}
    ${photo(c, 'divers/hp0', { classe: 'rapprochement-centre', sizes: '(max-width: 760px) 60vw, 46vw', priorite: true, attrs: 'data-iris-centre' })}
    ${photo(c, 'mariage/w4', { classe: 'rapprochement-droite', sizes: '(max-width: 760px) 30vw, 22vw' })}
  </div>
</section>

<section class="bloc fond-2" id="approach">
  <div class="conteneur deux-colonnes">
    ${photo(c, 'mariage/w27', { sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('mariages.approche.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('mariages.approche.titre')}</h2>
      <p class="texte-doux" data-anime>${c.t('mariages.approche.texte')}</p>
      ${photo(c, 'mariage/w7', { classe: 'approche-mains', sizes: '(max-width: 760px) 60vw, 22vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
    </div>
  </div>
</section>

<section class="bloc conteneur" id="weddings">
  <p class="surtitre" data-anime>${c.t('mariages.galerie.surtitre')}</p>
  <h2 class="titre-section" data-anime="lignes">${c.tb('mariages.galerie.titre')}</h2>
  ${rangees(c, MUR)}
</section>

<section class="fin clair" id="fin">
  <div class="conteneur fin-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.tb('mariages.fin.titre')}</h2>
      <p data-anime>${c.t('mariages.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'write', params: 'sujet=wedding', classe: 'bouton', texte: c.t('mariages.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener">${c.t('commun.whatsapp')} ${c.site.contact.telephone}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
      </p>
    </div>
    ${photo(c, 'mariage/w42', { classe: 'fin-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>
`;
