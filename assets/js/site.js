/* HeArtful pictures : effets propres au site. Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les boucles, les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Effets du plan (data-effet) : cercle, braises, index-photo, bande-film, regard, rapprochement, eventail, ruban-aime. */
import { demarrer, boucle, versObjet, quand, bloquerDefilement, debloquerDefilement, suivre, lacher } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const grand = () => window.matchMedia('(min-width: 761px)').matches;

/* Cercle : l'anneau de photos tourne seul, se fait tourner à la main (glisser, avec de l'élan) et se penche au
   défilement ; au centre, un grand portrait change toutes les trois secondes. Un toucher sans glisser ouvre la photo. */
const VITESSE_BASE = 5; // degrés par seconde
function cercle() {
  const el = $('.cercle');
  if (!el) return;
  const anneau = $('.cercle-anneau', el);
  const centre = $$('.centre-photo', el);
  let angle = 0, vitesse = VITESSE_BASE, tenu = null, glisse = false, chrono = -5, ic = 0;
  const angleDe = (e) => { const r = el.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    tenu = { id: e.pointerId, a: angleDe(e), x: e.clientX, y: e.clientY, t: performance.now() };
    glisse = false;
  });
  el.addEventListener('pointermove', (e) => {
    if (!tenu || e.pointerId !== tenu.id) return;
    if (!glisse && Math.hypot(e.clientX - tenu.x, e.clientY - tenu.y) > 6) {
      glisse = true; el.classList.add('en-main');
      try { el.setPointerCapture(e.pointerId); } catch {}
    }
    if (!glisse) return;
    const a = angleDe(e), t = performance.now();
    let d = a - tenu.a; if (d > 180) d -= 360; if (d < -180) d += 360;
    angle += d;
    const dt = Math.max(0.008, (t - tenu.t) / 1000);
    vitesse = Math.max(-400, Math.min(400, d / dt));
    tenu.a = a; tenu.t = t;
    anneau.style.transform = `rotate(${angle.toFixed(2)}deg)`;
  });
  const lacherCercle = () => { if (!tenu) return; tenu = null; el.classList.remove('en-main'); };
  el.addEventListener('dragstart', (e) => e.preventDefault());
  el.addEventListener('pointerup', lacherCercle);
  el.addEventListener('pointercancel', lacherCercle);
  /* Un glissement n'ouvre pas la photo sous le doigt. */
  el.addEventListener('click', (e) => { if (glisse) { e.preventDefault(); e.stopPropagation(); glisse = false; } }, true);
  boucle(el, (dt) => {
    if (!tenu) {
      vitesse += (VITESSE_BASE - vitesse) * Math.min(1, dt * 1.4);
      angle = (angle + vitesse * dt) % 360;
      anneau.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    }
    if (centre.length > 1) {
      chrono += dt;
      if (chrono > 3.2) {
        chrono = 0;
        centre[ic].classList.remove('actif');
        ic = (ic + 1) % centre.length;
        centre[ic].classList.add('actif');
      }
    }
  });
  if (gsap && ST) {
    gsap.fromTo($('.cercle-inclinaison', el), { rotateX: 0, scale: 1 }, {
      rotateX: 52, scale: 0.9, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
  }
}

/* Braises : petites lueurs qui montent dans l'ouverture (canvas 2D, densité de pixels limitée). */
function braises() {
  const cv = $('.braises');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  let w = 0, h = 0, parts = [];
  const nouvelle = (bas) => ({
    x: Math.random() * w, y: bas ? h + Math.random() * 40 : Math.random() * h,
    v: 14 + Math.random() * 38, r: 0.8 + Math.random() * 1.9, p: Math.random() * 6.28, a: 0.35 + Math.random() * 0.6,
  });
  const taille = () => {
    const r = cv.getBoundingClientRect();
    w = r.width; h = r.height;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = w < 760 ? 20 : 44;
    parts = Array.from({ length: n }, () => nouvelle(false));
  };
  taille();
  new ResizeObserver(taille).observe(cv);
  boucle(cv, (dt, t) => {
    ctx.clearRect(0, 0, w, h);
    for (const q of parts) {
      q.y -= q.v * dt;
      const x = q.x + Math.sin(t * 0.8 + q.p) * 14;
      if (q.y < -10) Object.assign(q, nouvelle(true));
      const vie = Math.min(1, q.y / (h * 0.85));
      const a = q.a * vie * (0.7 + 0.3 * Math.sin(t * 3 + q.p));
      if (a <= 0.01) continue;
      ctx.fillStyle = `rgba(238, 154, 77, ${(a * 0.18).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, q.y, q.r * 3.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = `rgba(255, 196, 130, ${a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, q.y, q.r, 0, 6.283); ctx.fill();
    }
  }, { lourde: true });
}

/* Index des rassemblements : la photo du nom au milieu de l'écran (ou survolé) s'affiche à côté. */
function indexPhoto() {
  const liste = $('[data-index]');
  if (!liste) return;
  const lignes = $$('.index-ligne', liste);
  const photos = $$('.index-photo');
  let actif = 0;
  const choisir = (i) => {
    if (i === actif || i < 0 || i >= lignes.length) return;
    lignes[actif].classList.remove('actif'); photos[actif] && photos[actif].classList.remove('actif');
    actif = i;
    lignes[i].classList.add('actif'); photos[i] && photos[i].classList.add('actif');
  };
  lignes.forEach((l, i) => {
    l.addEventListener('mouseenter', () => choisir(i));
    l.addEventListener('focusin', () => choisir(i));
  });
  if (ST) {
    /* Calculé depuis la progression de toute la liste : juste aussi après un saut direct. */
    ST.create({
      trigger: liste, start: 'top 62%', end: 'bottom 62%',
      onUpdate: (s) => choisir(Math.min(lignes.length - 1, Math.floor(s.progress * lignes.length))),
      onRefresh: (s) => choisir(Math.min(lignes.length - 1, Math.max(0, Math.floor(s.progress * lignes.length)))),
    });
  }
}

/* Bande de photos qui glisse au défilement (Retreats & Events, enfants des soul-portraits). */
function bandes() {
  if (!gsap || !ST) return;
  $$('[data-effet="bande-film"]').forEach((bande) => {
    const piste = $('.bande-piste', bande);
    const ouverture = bande.closest('.page-ouverture');
    const sens = bande.dataset.sens === '1' ? 1 : -1;
    const distance = () => Math.max(0, piste.scrollWidth - bande.clientWidth) * (ouverture ? 0.45 : 0.8);
    gsap.fromTo(piste, { x: () => (sens > 0 ? -distance() : 0) }, {
      x: () => (sens > 0 ? 0 : -distance()), ease: 'none',
      scrollTrigger: ouverture
        ? { trigger: ouverture, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
        : { trigger: bande, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
  });
}

/* Regard : trois portraits se succèdent dans un cercle qui s'ouvre au défilement jusqu'à l'image entière. */
function regard() {
  const zone = $('.regard');
  const fig = $('.regard-cercle');
  if (!zone || !fig) return;
  const photos = $$('.regard-photo', fig);
  let chrono = -5, i = 0;
  if (photos.length > 1) boucle(zone, (dt) => {
    chrono += dt;
    if (chrono < 3.4) return;
    chrono = 0;
    photos[i].classList.remove('actif');
    i = (i + 1) % photos.length;
    photos[i].classList.add('actif');
  });
  if (!gsap || !ST) return;
  const st = { trigger: '.ouverture-portraits', start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true };
  gsap.fromTo(fig, { '--r': '44%' }, { '--r': '76%', ease: 'none', scrollTrigger: st });
  gsap.fromTo('.regard-anneau', { '--anneau': 0.88 }, { '--anneau': 1.5, ease: 'none', scrollTrigger: { ...st } });
}

/* Visionneuse : toute photo d'une galerie s'ouvre en plein écran ; on la parcourt en glissant, aux flèches
   ou au clavier, Échap la ferme. Chaque photo a son lien direct (#voir=<groupe>/<rang>). */
function visionneuse() {
  const v = $('[data-visionneuse]');
  if (!v) return;
  const img = $('.vis-image', v), texte = $('.vis-texte', v), compteur = $('.vis-compteur', v);
  const boutons = $$('button', v);
  let liste = [], i = 0, retour = null, groupe = '';
  const lien = (g, n) => `#voir=${encodeURIComponent(g)}/${n + 1}`;
  const source = (a) => a.getAttribute('href') || a.dataset.src;
  const membres = (g) => $$(`[data-groupe="${CSS.escape(g)}"]`).filter((x) => source(x));
  const afficher = (sens = 0) => {
    const a = liste[i];
    if (!a) return;
    const vignette = a.querySelector('img');
    if (sens) { img.style.setProperty('--dx', `${sens * 28}px`); img.classList.add('change'); }
    const suite = new Image();
    suite.src = source(a);
    const poser = () => {
      img.src = suite.src;
      img.alt = vignette ? vignette.alt || a.dataset.legende || '' : a.dataset.legende || '';
      requestAnimationFrame(() => img.classList.remove('change'));
    };
    (suite.decode ? suite.decode() : Promise.resolve()).then(poser, poser);
    texte.textContent = a.dataset.legende || '';
    compteur.textContent = liste.length > 1 ? `${i + 1} / ${liste.length}` : '';
    const prec = $('.vis-prec', v), suiv = $('.vis-suiv', v);
    prec.hidden = suiv.hidden = liste.length < 2;
    history.replaceState(history.state, '', lien(groupe, i));
    /* Précharge la suivante. */
    const n = liste[(i + 1) % liste.length];
    if (n) { const p = new Image(); p.src = source(n); }
  };
  const ouvrirGroupe = (g, n, depuis) => {
    liste = membres(g);
    if (!liste.length) return false;
    groupe = g; i = Math.max(0, Math.min(n, liste.length - 1)); retour = depuis || null;
    v.hidden = false;
    afficher(0);
    requestAnimationFrame(() => v.classList.add('ouverte'));
    bloquerDefilement('visionneuse');
    suivre(v);
    $('.vis-fermer', v).focus({ preventScroll: true });
    return true;
  };
  const fermer = () => {
    if (v.hidden) return;
    v.classList.remove('ouverte');
    debloquerDefilement('visionneuse');
    lacher(v);
    history.replaceState(history.state, '', location.pathname + location.search);
    setTimeout(() => { v.hidden = true; img.removeAttribute('src'); }, 300);
    if (retour) retour.focus({ preventScroll: true });
  };
  const aller = (d) => { if (liste.length < 2) return; i = (i + d + liste.length) % liste.length; afficher(d); };
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const carte = e.target.closest('[data-ouvre-groupe]');
    const a = carte || e.target.closest('a.ouvre[data-groupe], .cercle-place[data-groupe]');
    if (!a) return;
    const g = carte ? carte.dataset.ouvreGroupe : a.dataset.groupe;
    const n = carte ? 0 : membres(g).indexOf(a);
    if (ouvrirGroupe(g, n, a)) e.preventDefault();
  });
  $('.vis-fermer', v).addEventListener('click', fermer);
  $('.vis-prec', v).addEventListener('click', () => aller(-1));
  $('.vis-suiv', v).addEventListener('click', () => aller(1));
  v.addEventListener('click', (e) => { if (e.target === v) fermer(); });
  document.addEventListener('keydown', (e) => {
    if (v.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); aller(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); aller(-1); }
    else if (e.key === 'Tab') {
      const visibles = boutons.filter((b) => !b.hidden);
      const k = visibles.indexOf(document.activeElement);
      e.preventDefault();
      visibles[(k + (e.shiftKey ? -1 : 1) + visibles.length) % visibles.length].focus();
    }
  });
  let depart = null;
  v.addEventListener('pointerdown', (e) => { depart = { x: e.clientX, y: e.clientY }; });
  v.addEventListener('pointerup', (e) => {
    if (!depart) return;
    const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
    depart = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) aller(dx < 0 ? 1 : -1);
  });
  /* Lien direct vers une photo. */
  const m = decodeURIComponent(location.hash).match(/^#voir=(.+)\/(\d+)$/);
  if (m) quand('pret', () => ouvrirGroupe(m[1], +m[2] - 1, null));
}

/* Rapprochement : deux photos de mariage viennent se poser contre la danse du centre. */
function rapprochement() {
  const r = $('.rapprochement');
  if (!r || !gsap || !ST) return;
  const st = { trigger: r, start: 'top 95%', end: 'center 45%', scrub: true, invalidateOnRefresh: true };
  gsap.fromTo('.rapprochement-gauche', { xPercent: -22, rotate: -7, scale: 0.92 }, { xPercent: 12, rotate: -2, scale: 1, ease: 'none', scrollTrigger: st });
  gsap.fromTo('.rapprochement-droite', { xPercent: 22, rotate: 7, scale: 0.92 }, { xPercent: -12, rotate: 2, scale: 1, ease: 'none', scrollTrigger: { ...st } });
}

/* Éventail : trois photos qui s'ouvrent comme des tirages tenus en main. */
function eventail() {
  const e = $('.eventail');
  if (!e || !gsap || !ST) return;
  const st = { trigger: '.ouverture-contact', start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true };
  gsap.fromTo('.eventail-gauche', { x: '-48%', rotate: -9 }, { x: '-78%', rotate: -15, ease: 'none', scrollTrigger: st });
  gsap.fromTo('.eventail-droite', { x: '48%', rotate: 8 }, { x: '78%', rotate: 14, ease: 'none', scrollTrigger: { ...st } });
  gsap.fromTo('.eventail-centre', { y: 0, rotate: -1 }, { y: -30, rotate: 1.5, ease: 'none', scrollTrigger: { ...st } });
}

/* Arrivée du premier écran : pendant l'ouverture de l'intro, ou pendant le retrait du voile. */
function arriveePage(tl, t) {
  const titre = $('[data-ouverture-titre]');
  const lignes = $$('[data-ouverture-titre] .ligne-masque > span');
  const autres = $$('.hero-anim, .page-anim');
  if (titre) tl.set(titre, { opacity: 1 }, t);
  if (lignes.length) tl.fromTo(lignes, { yPercent: 140 }, { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out' }, t);
  if (autres.length) tl.fromTo(autres, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power2.out' }, t + 0.12);
  const places = $$('.cercle-place');
  if (places.length) tl.fromTo(places, { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.6, stagger: 0.03, ease: 'back.out(1.6)' }, t - 0.1);
  return tl;
}

function etatFinal() {
  $$('[data-anime="gsap"]').forEach((el) => { el.classList.add('vu'); el.style.opacity = ''; el.style.transform = ''; });
  if (gsap) gsap.set('[data-ouverture-titre] .ligne-masque > span, .cercle-place', { clearProps: 'transform,opacity' });
}

demarrer({
  preparer() {
    cercle();
    indexPhoto();
    bandes();
    regard();
    rapprochement();
    eventail();
    visionneuse();
    quand('pret', () => braises());
  },
  /* Intro (moins de 3 s) : l'anneau de points tourne, le nom se souligne, puis l'anneau glisse jusqu'à l'objet
     d'ouverture de la page (le cercle de photos sur l'accueil) et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { rotate: -120 }, { rotate: 0, duration: 0.95, ease: 'power2.out' }, 0)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, 0.15)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.85);
    versObjet(tl, { a: 1.0 });
    arriveePage(tl, 1.42);
    tl.call(() => $$('[data-anime="gsap"]').forEach((el) => el.classList.add('vu')));
    return tl;
  },
  etatFinal,
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ delay: 0.12, onComplete: () => $$('[data-anime="gsap"]').forEach((el) => el.classList.add('vu')) });
    arriveePage(tl, 0);
  },
});
