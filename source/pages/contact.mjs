/* Contact : ouverture scindée avec trois tirages en éventail (« eventail »), formulaire simulé prérempli
   par l'adresse (?sujet=event|portrait|wedding|travel), contact direct, et Sofie en quelques mots. */
import { html } from '../../outils/gabarit.mjs';
import { photo } from '../gabarits/photos.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'ev/37-960.webp' };

export default (c) => html`
<section class="page-ouverture conteneur ouverture-contact" id="debut">
  <div>
    <p class="surtitre page-anim" data-anime="gsap">${c.t('contact.surtitre')}</p>
    <h1 class="page-titre" data-anime="gsap" data-ouverture-titre><span class="ligne-masque"><span>${c.t('contact.titre1')}</span></span><span class="ligne-masque"><span>${c.tb('contact.titre2')}</span></span></h1>
    <div class="page-anim" data-anime="gsap">
      <p class="page-intro">${c.t('contact.texte')}</p>
      <div class="page-actions">
        <a class="bouton" href="#write" data-action-principale data-survol="magnetique">${c.t('contact.action')}</a>
        <a class="bouton bouton--contour" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener" data-info-cle>${c.t('contact.info')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
      </div>
    </div>
  </div>
  <div class="eventail" data-effet="eventail" role="img" aria-label="${c.s('contact.eventail')}">
    ${photo(c, 'ev/37', { classe: 'eventail-gauche', ratio: '4 / 5', alt: '', sizes: '(max-width: 760px) 40vw, 22vw' })}
    ${photo(c, 'portraits/sp18', { classe: 'eventail-droite', ratio: '4 / 5', alt: '', sizes: '(max-width: 760px) 40vw, 22vw' })}
    ${photo(c, 'nature/n17', { classe: 'eventail-centre', ratio: '4 / 5', alt: '', sizes: '(max-width: 760px) 50vw, 26vw', priorite: true, attrs: 'data-iris-centre' })}
  </div>
</section>

<section class="bloc clair" id="write">
  <div class="conteneur contact-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.tb('contact.form.titre')}</h2>
      <p class="texte-doux" data-anime>${c.t('contact.form.texte')}</p>
      <form data-formulaire class="formulaire" action="#" novalidate>
        <div class="champs-deux">
          <div class="champ"><label for="f-nom">${c.t('contact.form.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
          <div class="champ"><label for="f-email">${c.t('contact.form.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        </div>
        <div class="champs-deux">
          <div class="champ"><label for="f-tel">${c.t('contact.form.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
          <div class="champ"><label for="f-date">${c.t('contact.form.date')}</label><input id="f-date" name="date" autocomplete="off"></div>
        </div>
        <div class="champ"><label for="f-sujet">${c.t('contact.form.sujet')}</label>
          <select id="f-sujet" name="sujet">
            <option value="event">${c.t('contact.form.sujetEvent')}</option>
            <option value="portrait">${c.t('contact.form.sujetPortrait')}</option>
            <option value="wedding">${c.t('contact.form.sujetWedding')}</option>
            <option value="travel">${c.t('contact.form.sujetTravel')}</option>
            <option value="autre" selected>${c.t('contact.form.sujetAutre')}</option>
          </select></div>
        <div class="champ"><label for="f-message">${c.t('contact.form.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
        <p class="mention-donnees">${c.t('contact.form.donnees')}</p>
        <button type="submit" class="bouton">${c.t('contact.form.envoyer')}</button>
        <p data-message-envoi role="status" tabindex="-1" hidden></p>
      </form>
    </div>
    <div>
      <h2 class="surtitre" data-anime>${c.t('contact.direct.titre')}</h2>
      <ul class="direct" data-anime="cascade">
        <li><span class="etiquette">${c.t('contact.direct.whatsapp')}</span><a href="${c.site.contact.whatsapp}" target="_blank" rel="noopener">${c.site.contact.telephone}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></li>
        <li><span class="etiquette">${c.t('contact.direct.telephone')}</span><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></li>
        <li><span class="etiquette">${c.t('contact.direct.email')}</span><span class="selectionnable">${c.site.contact.email}</span></li>
        <li><span class="texte-doux">${c.t('contact.direct.region')}</span></li>
      </ul>
      ${photo(c, 'nature/n30', { classe: 'contact-photo', sizes: '(max-width: 760px) 92vw, 34vw', attrs: 'data-fx="zoom"' })}
    </div>
  </div>
</section>

<section class="bloc fond-2" id="about">
  <div class="conteneur carte-sofie">
    ${photo(c, 'divers/sofie', { alt: c.s('contact.sofie.alt'), classe: 'polaroid', sizes: '(max-width: 760px) 80vw, 380px', attrs: 'data-fx="vitesse" data-fx-force="4"' })}
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.tb('contact.sofie.titre')}</h2>
      <p class="texte-doux" data-anime>${c.t('contact.sofie.texte')}</p>
      <p data-anime>${c.lien('accueil', { ancre: 'sofie', classe: 'lien-fleche', texte: c.t('contact.sofie.lien') })}</p>
    </div>
  </div>
</section>
`;
