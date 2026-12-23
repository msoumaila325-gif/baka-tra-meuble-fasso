import { expect, test, type Page } from '@playwright/test';
import { MEUBLES } from '../contenu/meubles';
import { CATEGORIES, MATIERES, PIECES } from '../contenu/rayons';
import { REGLAGES } from '../contenu/reglages';

const messageDe = async (page: Page, selecteur: string) => {
  const lien = new URL((await page.locator(selecteur).first().getAttribute('href'))!);
  expect(lien.origin + lien.pathname).toBe(`https://wa.me/${REGLAGES.whatsapp}`);
  return lien.searchParams.get('text');
};
// Un meuble qui existe en plusieurs couleurs : les tests suivent contenu/meubles.ts.
const m = MEUBLES.find(x => x.couleurs.length > 1)!;

test('toutes les pages s’ouvrent, sans erreur ni débordement', async ({ page }) => {
  test.setTimeout(120_000);
  const erreurs: string[] = [];
  page.on('pageerror', e => erreurs.push(`${page.url()} : ${e.message}`));
  page.on('response', r => { if (r.status() >= 400) erreurs.push(`${r.status()} ${r.url()}`); });
  const listes = ['catalogue', ...[...CATEGORIES, ...PIECES, ...MATIERES].map(x => x.id)];
  for (const chemin of ['', 'nouveautes', 'inspirations', 'selection', 'contact', ...listes, ...MEUBLES.map(x => `meuble/${x.id}`)]) {
    await page.goto(`/${chemin}`);
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `/${chemin} déborde`).toBeLessThanOrEqual(0);
  }
  expect(erreurs).toEqual([]);
});

test('le menu mène à une pièce', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Menu', exact: true }).tap();
  const pieces = page.locator('#menu').getByRole('button', { name: 'Pièces' });
  if (isMobile) await pieces.tap(); else await pieces.hover();
  await page.locator('#menu').getByRole('link', { name: 'Chambre' }).click();
  await expect(page).toHaveURL('/chambre');
  await expect(page.locator('h1')).toHaveText('Chambre');
  await expect(page.locator('.rayon.ouvert, #menu.ouvert')).toHaveCount(0);
});

test('la couleur choisie change les photos et le message WhatsApp', async ({ page }) => {
  await page.goto(`/meuble/${m.id}`);
  await page.locator(`.infos [data-couleur="${m.couleurs[1]}"]`).click();
  await expect(page.locator('.galerie .piste img').first()).toHaveAttribute('src', new RegExp(`${m.couleurs[1]}-1`));
  const nom = (await page.locator('#couleur').textContent())!.toLowerCase();
  expect(await messageDe(page, '.infos .wa')).toContain(`${m.nom}, couleur ${nom}`);
});

test('la sélection reste après rechargement et part sur WhatsApp', async ({ page }) => {
  await page.goto(`/meuble/${m.id}`);
  await page.locator('#choix').click();
  await expect(page.locator('#nb-selection')).toHaveText('1');
  await page.goto('/selection');
  await expect(page.locator('.article')).toContainText(m.nom);
  expect(await messageDe(page, '.resume .wa')).toContain(`- ${m.nom}`);
  await page.getByRole('button', { name: `Retirer ${m.nom}` }).click();
  await expect(page.locator('#nb-selection')).toHaveText('0');
});

test('la recherche trouve un meuble sans les accents', async ({ page }) => {
  await page.goto('/');
  await page.locator('#loupe').click();
  await page.locator('#q').fill(m.nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase());
  await expect(page.locator('#trouves a').first()).toContainText(m.nom);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(`/meuble/${m.id}`);
  await expect(page.locator('#recherche.ouvert')).toHaveCount(0);
});

test('le filtre de couleur garde les bons meubles', async ({ page, isMobile }) => {
  await page.goto('/catalogue');
  if (isMobile) await page.locator('.filtres summary').tap();
  await page.locator(`.filtres input[value="${m.couleurs[0]}"]`).check();
  const attendus = MEUBLES.filter(x => (x.couleurs as readonly string[]).includes(m.couleurs[0]));
  await expect(page.locator('.carte')).toHaveCount(attendus.length);
});

test('les grandes photos de l’accueil défilent et se mettent en pause', async ({ page }) => {
  await page.goto('/');
  const actif = page.locator('.reperes .actif');
  await expect(actif).toHaveText('01');
  await page.mouse.move(5, 5);
  await expect(actif).toHaveText('02', { timeout: 10_000 });
  await page.locator('#pause').click();
  await page.waitForTimeout(7000);
  await expect(actif).toHaveText('02');
});

test('la question écrite s’ouvre dans WhatsApp', async ({ page }) => {
  await page.goto('/');
  await page.locator('#mot').fill('Avez-vous un lit ?');
  expect(await messageDe(page, '#mot-wa')).toBe(`Bonjour ${REGLAGES.nom}, Avez-vous un lit ?`);
});
