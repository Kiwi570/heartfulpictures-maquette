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
}
