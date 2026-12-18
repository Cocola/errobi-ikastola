import { test, expect, type Page } from '@playwright/test';
import { routes, pathFor } from '../src/data/routes';
import { school } from '../src/data/school';

const site = 'https://www.errobi-ikastola-kanbo.com';

async function dismissInvitation(page: Page) {
  if (await page.locator('.open-day').isVisible()) {
    await page.locator('#invitation .dismiss').click();
    await expect(page.locator('#invitation')).toBeHidden();
  }
}

test('Sitemap et pages bilingues sans JavaScript', async ({page,request}) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  expect(new Set(locs).size).toBe(14);
  expect(await (await request.get('/robots.txt')).text()).toContain(site+'/sitemap.xml');
  await page.context().route('**/*', route =>
    route.request().resourceType() === 'script' ? route.abort() : route.continue());
  for (const {lang, page: key} of routes) {
    const path = pathFor(lang,key);
    expect(locs).toContain(site+path);
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);
    expect(await response!.text()).toContain('<h1');
    await expect(page.locator('html')).toHaveAttribute('lang',lang);
    if (lang === 'eu') await expect(page.locator('#new-tab-hint')).toHaveText('Fitxa berri batean idekitzen da');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', site+path);
    for (const l of ['fr','eu','x-default'] as const) {
      await expect(page.locator('link[hreflang="'+l+'"]')).toHaveAttribute('href',
        site+pathFor(l === 'fr' ? 'fr' : 'eu',key));
    }
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content',site+path);
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    expect(schema['@type']).toBe('ElementarySchool');
    await expect(page.locator('a.language')).toHaveAttribute('href',pathFor(lang==='fr'?'eu':'fr',key));
    await expect(page.locator('.wide-nav .support-link')).toHaveAttribute('href',school.donations);
    expect(await page.locator('a[href^="https:"]:not([target="_blank"])').count()).toBe(0);
    await expect(page.locator('.print-photo figcaption, .hero-figure figcaption')).toHaveCount(0);
    expect(await page.locator('img:not([alt])').count()).toBe(0);
  }
});

test('Pages sans débordement, images et liens internes valides', async ({page}) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  const links = new Set<string>();
  const targets = new Set<string>();
  for (const {lang,page:key} of routes) {
    const path = pathFor(lang,key);
    await page.goto(path);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => {
        img.loading = 'eager';
        return img.decode();
      }));
    });
    for (const href of await page.locator('a').evaluateAll(nodes => nodes.map(n=>(n as HTMLAnchorElement).href))) {
      const url = new URL(href);
      if (url.hostname === '127.0.0.1') links.add(url.pathname + url.hash);
    }
    targets.add(path);
    for (const id of await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id))) {
      targets.add(path+'#'+id);
    }
    for (const width of [320,390,768,980,1051,1280]) {
      await page.setViewportSize({width,height:844});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),path+' '+width).toBe(width);
    }
  }
  expect([...links].filter(href=>!targets.has(href))).toEqual([]);
  expect(errors).toEqual([]);
});

test('Menu, cantine, horaires et plan', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang','eu');
  await dismissInvitation(page);
  const menu = page.locator('.nav-menu summary');
  const width = (await menu.boundingBox())!.width;
  await menu.click();
  await expect(menu.locator('.close-label')).toHaveText('Hetsi');
  expect((await menu.boundingBox())!.width).toBe(width);
  await page.locator('.menu-shortcut').last().click();
  await expect(page).toHaveURL(/\/eu\/jantokia\/$/);
  await page.locator('.language').click();
  await expect(page).toHaveURL(/\/fr\/cantine\/$/);
  await menu.click();
  await page.locator('.menu-shortcut').first().click();
  await expect(page.locator('#planoa svg[role=img]')).toHaveAccessibleName('Plan des accès à l’ikastola');
  await expect(page.locator('#planoa svg[role=img]')).toHaveAccessibleDescription(/côté place Errobi/);
  await expect(page.locator('#planoa')).toContainText('Portail arrière');
  await expect(page.locator('#planoa')).toContainText('Dès 16 h 45');
  await page.goto('/fr/horaires-et-garderie/#planoa');
  await expect(page.locator('.mobile-contact')).toBeHidden();
  await page.locator('.language').click();
  await expect(page).toHaveURL(/\/eu\/ordutegiak\/#planoa$/);
  await expect(page.locator('#planoa')).toContainText('Xeila nagusia');
});

test('FAQ, équipe, commissions, carrousel et navigation fixe', async ({page}) => {
  await page.goto('/fr/');
  await dismissInvitation(page);
  await expect(page.locator('a.print-image').first()).toHaveAttribute('target','_blank');
  await expect(page.locator('.album-track figure')).toHaveCount(6);
  await page.locator('.album-next').click();
  await expect(page.locator('.album-count')).toHaveText('2 / 6');
  await expect(page.locator('.header')).toHaveClass(/is-compact/);
  await page.locator('.quick .shortcut').last().click();
  await expect(page).toHaveURL(/#faq$/);
  await expect(page.locator('.faq-item')).toHaveCount(7);
  await page.getByText(/Mon enfant peut-il entrer en toute petite section/).click();
  await expect(page.locator('.faq-item[open] p')).toContainText('sans repas à Jantegi');
  await page.locator('.language').click();
  await expect(page).toHaveURL(/\/eu\/izen-emateak\/#faq$/);
  await page.goto('/eu/ikastola/#taldea');
  await expect(page.locator('.portraits li')).toHaveCount(11);
  await page.goto('/fr/association/');
  await expect(page.locator('.chart-missions details')).toHaveCount(10);
  await page.getByText('Hezkuntza · Pédagogie').click();
  await expect(page.locator('.chart-node[open] p')).toBeVisible();
});

test('Photo mobile et préférence de mouvement réduit', async ({browser}) => {
  for (const dpr of [2,3]) {
    const page = await browser.newPage({deviceScaleFactor:dpr,viewport:{width:390,height:844},reducedMotion:'reduce'});
    await page.goto('/');
    const photo = await page.locator('.school-photo').evaluate((img:HTMLImageElement)=> img.currentSrc);
    expect(photo).toContain(dpr === 2 ? 'kanbo-720' : '_astro/');
    const bytes = (await page.request.get(photo)).headers()['content-length'];
    expect(Number(bytes)).toBeLessThan(150000);
    expect(await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.includes('/motion.')))).toBe(false);
    await page.close();
  }
});

test('Bandeau et fin des portes ouvertes, heure de Paris', async ({page}) => {
  await page.clock.setFixedTime(new Date('2027-01-30T10:00:00Z'));
  await page.goto('/fr/');
  const banner = page.locator('.open-day');
  // Une compilation postérieure à la journée ne génère plus le bandeau.
  if (await banner.count()) {
    const popup = page.getByRole('dialog');
    await expect(popup).toHaveAccessibleName('Portes ouvertes');
    await popup.getByText('Euskara').click();
    await expect(popup).toHaveAccessibleName('Ate idekiak');
    await expect(popup.locator('.dismiss')).toHaveAccessibleName('Hetsi');
    await page.keyboard.press('Escape');
    await expect(popup).toHaveCount(0);
    await page.locator('.language').click();
    await expect(page).toHaveURL(/\/eu\/$/);
    await expect(banner.locator('strong')).toHaveText('Ate idekiak');
    await expect(popup).toHaveCount(0);
    await page.locator('.language').click();
    await expect(page).toHaveURL(/\/fr\/$/);
    await expect(popup).toHaveCount(0);
    await expect(banner).toBeVisible();
    await banner.click();
    await expect(page).toHaveURL(/#bisita$/);
  }
  await page.clock.setFixedTime(new Date('2027-01-30T11:01:00Z'));
  await page.goto('/fr/');
  await expect(banner).toBeHidden();
  await expect(page.locator('#invitation')).toBeHidden();
});

test('Animation initiale et transition de page', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.addInitScript(() => document.addEventListener('animationstart', e => {
    if (e.target instanceof Element && e.target.matches('.print-intro'))
      sessionStorage.setItem(e.animationName, 'ok');
  }));
  await page.goto('/');
  await expect.poll(()=>page.evaluate(()=>sessionStorage.getItem('lift-print'))).toBe('ok');
  await dismissInvitation(page);
  await page.locator('.hero .button').click();
  await expect(page).toHaveURL(/ikastola\/#proiektua$/);
  expect(await page.evaluate(()=>sessionStorage.getItem('cover-page'))).toBe('ok');
  await expect(page.locator('.cut-school-leaf')).toHaveAttribute('style',/transform/);
});

test('Invitation en euskara, traduction et accès à la visite', async ({page}) => {
  await page.clock.setFixedTime(new Date('2027-01-30T10:00:00Z'));
  await page.goto('/');
  test.skip(!await page.locator('#invitation').count(), 'Événement passé au moment de la compilation');
  const popup = page.getByRole('dialog');
  await expect(popup).toHaveAccessibleName('Ate idekiak');
  await expect(popup.locator('.dismiss')).toHaveAccessibleName('Hetsi');
  await popup.getByText('Français').click();
  await expect(popup).toHaveAccessibleName('Portes ouvertes');
  await expect(popup.locator('.dismiss')).toHaveAccessibleName('Fermer');
  await popup.getByText('Venir à l’ikastola').click();
  await expect(page).toHaveURL(/\/fr\/inscriptions-et-contact\/#bisita$/);
  await expect(page.locator('#bisita')).toBeInViewport();
  await page.goBack();
  await expect(page.locator('#invitation')).toBeHidden();
});

test('L’invitation et le bandeau expirent aussi sur la page ouverte', async ({page}) => {
  await page.clock.setFixedTime(new Date('2027-01-30T10:59:59Z'));
  await page.goto('/fr/');
  test.skip(!await page.locator('#invitation').count(), 'Événement passé au moment de la compilation');
  await expect(page.locator('#invitation')).toBeVisible();
  await page.clock.setFixedTime(new Date('2027-01-30T11:00:00Z'));
  await expect(page.locator('#invitation')).toBeHidden();
  await expect(page.locator('.open-day')).toBeHidden();
});
