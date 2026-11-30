/* HeArtful pictures : effets propres au site. Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les boucles, les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Effets du plan (data-effet) : cercle, braises, index-photo, bande-film, regard, rapprochement, eventail, ruban-aime. */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const grand = () => window.matchMedia('(min-width: 761px)').matches;

/* Cercle : l'anneau de photos tourne lentement (boucle à l'écran seulement) et se penche au défilement. */
function cercle() {
  const el = $('.cercle');
  if (!el) return;
  const anneau = $('.cercle-anneau', el);
  let angle = 0;
  boucle(el, (dt) => {
    angle = (angle + dt * 5) % 360;
    anneau.style.transform = `rotate(${angle.toFixed(2)}deg)`;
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

/* Regard : le portrait s'ouvre d'un cercle autour du visage jusqu'à l'image entière. */
function regard() {
  const fig = $('.regard-cercle');
  if (!fig || !gsap || !ST) return;
  gsap.fromTo(fig, { '--r': '42%' }, {
    '--r': '76%', ease: 'none',
    scrollTrigger: { trigger: '.ouverture-portraits', start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
  });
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
