/* Parcours propres à HeArtful pictures : formulaire de contact prérempli par l'adresse et simulé,
   index des rassemblements dont la photo suit le nom survolé. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  {
    const { ctx, page } = await contexte({ taille: T('390×844') });
    try {
      for (const [sujet, attendu] of [['wedding', 'wedding'], ['portrait', 'portrait'], ['event', 'event'], ['travel', 'travel']]) {
        await page.goto(`${BASE}/contact?sujet=${sujet}#write`, { waitUntil: 'load' });
        await attendrePret(page);
        const v = await page.$eval('#f-sujet', (s) => s.value);
        if (v !== attendu) R.echec('formulaire prérempli', `?sujet=${sujet} donne « ${v} » au lieu de « ${attendu} »`, { page: '/contact', taille: '390×844' });
      }
      await page.goto(`${BASE}/contact#write`, { waitUntil: 'load' });
      await attendrePret(page);
      await page.click('form[data-formulaire] button[type="submit"]');
      await attendre(300);
      const erreurs = await page.$$eval('[aria-invalid="true"]', (l) => l.length);
      if (!erreurs) R.echec('formulaire', 'un envoi vide ne signale aucune erreur', { page: '/contact', taille: '390×844' });
      await page.fill('#f-nom', 'Test Visiteur');
      await page.fill('#f-email', 'test@example.com');
      await page.fill('#f-message', 'A soul-portrait in spring.');
      await page.click('form[data-formulaire] button[type="submit"]');
      await page.click('form[data-formulaire] button[type="submit"]').catch(() => {});
      await attendre(600);
      const msg = await page.$eval('[data-message-envoi]', (m) => (m.hidden ? '' : m.textContent.trim()));
      if (!msg) R.echec('formulaire', 'aucun message « simulé » après un envoi valide', { page: '/contact', taille: '390×844' });
    } finally { await ctx.close(); }
  }
  {
    const { ctx, page } = await contexte({ taille: T('1366×768') });
    try {
      await page.goto(`${BASE}/#gatherings`, { waitUntil: 'load' });
      await attendrePret(page);
      const lignes = page.locator('.index-ligne');
      const n = await lignes.count();
      if (n < 2) { R.echec('index des rassemblements', 'liste introuvable', { page: '/', taille: '1366×768' }); return; }
      await lignes.nth(n - 1).scrollIntoViewIfNeeded();
      await lignes.nth(n - 1).hover();
      await attendre(700);
      const ok = await page.evaluate((i) => {
        const p = document.querySelectorAll('.index-photo')[i];
        return !!p && p.classList.contains('actif') && getComputedStyle(p).opacity > 0.9;
      }, n - 1);
      if (!ok) R.echec('index des rassemblements', 'la photo ne suit pas le nom survolé', { page: '/', taille: '1366×768' });
    } finally { await ctx.close(); }
  }
  {
    /* Visionneuse : une photo de galerie s'ouvre, les flèches la font avancer, Échap la ferme, le lien direct l'ouvre. */
    for (const taille of ['1366×768', '390×844']) {
      const { ctx, page } = await contexte({ taille: T(taille) });
      try {
        await page.goto(`${BASE}/soul-portraits#portraits`, { waitUntil: 'load' });
        await attendrePret(page);
        const vignette = page.locator('.planche a.ouvre').nth(1);
        await vignette.scrollIntoViewIfNeeded();
        await vignette.click();
        await attendre(700);
        const ouverte = await page.$eval('[data-visionneuse]', (v) => !v.hidden);
        if (!ouverte) { R.echec('visionneuse', 'un clic sur une photo de la galerie ne l’ouvre pas', { page: '/soul-portraits', taille }); continue; }
        const avant = await page.$eval('.vis-compteur', (e) => e.textContent);
        await page.keyboard.press('ArrowRight');
        await attendre(500);
        const apres = await page.$eval('.vis-compteur', (e) => e.textContent);
        if (avant === apres) R.echec('visionneuse', `la flèche ne change pas de photo (${avant})`, { page: '/soul-portraits', taille });
        const dims = await page.$eval('.vis-image', (i) => { const r = i.getBoundingClientRect(); return { w: r.width, h: r.height, top: r.top, bottom: r.bottom, vh: innerHeight }; });
        if (dims.w < 100 || dims.top < 0 || dims.bottom > dims.vh) R.echec('visionneuse', `photo mal placée (${Math.round(dims.w)} px de large, de ${Math.round(dims.top)} à ${Math.round(dims.bottom)} px)`, { page: '/soul-portraits', taille });
        await page.keyboard.press('Escape');
        await attendre(500);
        if (!(await page.$eval('[data-visionneuse]', (v) => v.hidden))) R.echec('visionneuse', 'Échap ne ferme pas la visionneuse', { page: '/soul-portraits', taille });
        await page.goto(`${BASE}/retreats-events#voir=creativity/2`, { waitUntil: 'load' });
        await attendrePret(page);
        await attendre(900);
        const cpt = await page.$eval('.vis-compteur', (e) => e.textContent).catch(() => '');
        if (!cpt.startsWith('2 /')) R.echec('visionneuse', `le lien direct #voir=creativity/2 n’ouvre pas la 2e photo (« ${cpt} »)`, { page: '/retreats-events', taille });
      } finally { await ctx.close(); }
    }
  }
}
