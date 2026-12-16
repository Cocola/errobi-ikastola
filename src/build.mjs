import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path/posix';
import { fileURLToPath } from 'node:url';
import { copy, school, photographs, team } from './content.mjs';

const output = fileURLToPath(new URL('../site/', import.meta.url));
const domain = 'https://www.errobi-ikastola-kanbo.com';
const primary = ['school', 'daily', 'association', 'contact'];
const routes = Object.keys(copy.eu.urls);
const pathFor = (lang, key) => join(lang, copy[lang].urls[key], 'index.html');
const webPath = (lang, key) => '/' + pathFor(lang,key).replace(/index\.html$/, '');
const escape = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const shapes = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external:'<path d="M5 19 18 6M7 6h11v11"/>',
  menu:'<path d="M3 8h18M3 16h18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  dish:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18m12 0V3c-3 2-4 6-4 11h4"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  book:'<path d="M2 5c4-1 7 0 10 2 3-2 6-3 10-2v14c-4-1-7 0-10 2-3-2-6-3-10-2ZM12 7v14"/>',
  sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  question:'<path d="M21 11a9 9 0 0 1-9 9H4l1.5-3A9 9 0 1 1 21 11Z"/><path d="M9.6 8.6a2.5 2.5 0 1 1 3.8 2.1c-1 .6-1.4 1-1.4 2M12 15.8v.1"/>',
  mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};
const icon = name => '<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+shapes[name]+'</svg>';
const decoration = await readFile(join(output, 'assets/decoration.svg'), 'utf8');
const availableAssets = new Set(await readdir(join(output, 'assets')));
const petals = decoration.replace('<svg ', '<svg class="petals" aria-hidden="true" focusable="false" ');


function render(lang, key, file) {
  const t = copy[lang], other = lang === 'eu' ? 'fr' : 'eu';
  const newTab = lang === 'eu' ? 'Fitxa berri batean irekitzen da' : 'S’ouvre dans un nouvel onglet';
  const externalAttrs = 'target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-hint"';
  const link = (href, label, cls='text-link', symbol='arrow') =>
    `<a class="${cls}" href="${escape(href)}" ${symbol === 'external' ? externalAttrs : ''}>${label}${icon(symbol)}</a>`;
  const from = dest => relative(dirname(file),dest) || 'index.html';
  const url = page => from(pathFor(lang,page));
  const asset = name => from('assets/'+name);
  const title = key === 'home' ? t.title : t.titles[key]+' · Errobi Ikastola';
  const description = ({home:t.intro, school:t.schoolIntro, daily:t.dailyIntro, hours:t.hourIntro, meals:t.mealIntro, association:t.assocIntro, contact:t.contactIntro})[key];
  const photo = '<img class="school-photo" src="'+asset('kanbo-720.webp')+'" srcset="'+asset('kanbo-720.webp')+' 720w, '+asset('kanbo-1440.webp')+' 1440w" sizes="(min-width: 860px) 48vw, 95vw" width="1440" height="823" alt="'+t.photo+'" fetchpriority="high">';
  const logo = '<img class="logo" src="'+asset('errobi-medailoia.svg')+'" width="216" height="216" alt="Errobi Ikastola">';
  function cut(name, position) {
    return `<img class="print-cut cut-${position}" src="${asset(name+'.webp')}" alt="" aria-hidden="true" draggable="false">`;
  }
  function navLink(k) {
    return '<a href="'+url(k)+'"'+(k === key ? ' aria-current="page"' : '')+'>'+t.titles[k]+'</a>';
  }
  const faqHref = key === 'contact' ? '#faq' : url('contact')+'#faq';
  const faqLabel = lang === 'eu' ? 'Ohiko galderak' : 'FAQ';
  const menuLinks = primary.map(navLink).join('') +
    `<a href="${faqHref}" aria-label="${faqLabel} · ${t.faqTitle}">${faqLabel}</a>` +
    link(school.donations,t.support,'support-link','external');
  const closeMenu = lang === 'eu' ? 'Itxi' : 'Fermer';
  const header = `<header class="header">
    <div class="header-ink" aria-hidden="true">${cut('hegoa','mast-right')}</div>
    <div class="wrap top">
      <a class="brand" href="${url('home')}" aria-label="${t.homeLabel}">${logo}</a>
      <nav class="wide-nav" aria-label="${t.menu}">${menuLinks}</nav>
      <div class="head-tools">
        <a class="language" lang="${other}" hreflang="${other}" aria-label="${t.lang}" title="${t.lang}" href="${from(pathFor(other,key))}">${other === 'eu' ? 'EUS' : 'FR'}</a>
        <details class="nav-menu"><summary><span class="menu-lines" aria-hidden="true"></span><span class="open-label">${t.menu}</span><span class="close-label">${closeMenu}</span></summary>
          <nav class="menu-board" aria-label="${t.menu}">
            <div class="menu-paper"><div class="menu-pages">${menuLinks}</div>
              <div class="menu-quick">${link(url('hours'),t.titles.hours,'menu-shortcut','clock')}${link(url('meals'),t.titles.meals,'menu-shortcut','dish')}</div>
            </div>
          </nav>
        </details>
      </div>
    </div>
  </header>`;

  const introPrint = `<div class="print-intro" aria-hidden="true"><div class="intro-sign">${petals}<span>Errobi Ikastola</span></div></div>`;
  function poster() {
    return `<section class="poster-stage"><div class="hero wrap">
      <div class="hero-copy"><h1>${t.hero[0]} <em>${t.hero[1]}</em></h1>
        <p>${t.intro}</p>
        <div class="hero-actions">${link(url('school')+'#proiektua',t.discover,'button')}
          ${link(url('school')+'#taldea',t.meet)}</div>
      </div>
      <figure class="hero-figure"><div class="photo-mask">${photo}</div>
        <figcaption>${icon('pin')}${t.place}</figcaption>
        <span class="corner-spray spray-lower-left" aria-hidden="true">${petals}</span>
      </figure>
    </div></section>`;
  }
  function quick(withFAQ = false) {
    const cards = [
      [url('hours'), 'clock', t.titles.hours, t.hoursHint],
      [url('meals'), 'dish', t.titles.meals, t.mealHint]
    ];
    if (withFAQ) cards.push([faqHref, 'question', t.faqTitle, t.faqHint]);
    return `<nav class="quick wrap" aria-label="${t.quick}">${cards.map(([href,symbol,label,hint])=>
      `<a class="shortcut" href="${href}"><span class="icon-disc">${icon(symbol)}</span><span><strong>${label}</strong><small>${hint}</small></span>${icon('arrow')}</a>`).join('')}</nav>`;
  }
  function printPhoto(id, corner = false) {
    const { file, width, height, source, credit: photographer, [lang]: [caption, alt] } = photographs[id];
    if (!availableAssets.has(file + '.webp')) return '';
    const label = lang === 'eu' ? 'Jatorrizko argitalpena' : 'Publication originale';
    const lastSpace = caption.lastIndexOf(' ') + 1;
    const linkedCaption = escape(caption.slice(0, lastSpace)) + '<span class="credit-end">' + escape(caption.slice(lastSpace)) + icon('external') + '</span>';
    const credit = source ? `<a ${externalAttrs} href="${source}" aria-label="${escape(caption+' · '+label)}">${linkedCaption}</a>` : escape(caption);
    return `<figure class="print-photo">
      <div class="print-image"><img src="${asset(file+'.webp')}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${escape(alt)}">
        ${corner ? '<span class="corner-spray spray-upper-right" aria-hidden="true">'+petals+'</span>' : ''}
      </div>
      <figcaption>${credit}${photographer ? '<small>© '+escape(photographer)+'</small>' : ''}</figcaption>
    </figure>`;
  }
  function album() {
    const artwork = availableAssets.has(photographs.artwork.file + '.webp') ? 'artwork' : 'mosaic';
    const library = availableAssets.has(photographs.library.file + '.webp') ? 'library' : 'bookBins';
    const photos = ['playground', artwork, 'firstAid', library, 'trail', 'singing', 'plaque', 'feast', 'gate']
      .filter(id => availableAssets.has(photographs[id].file + '.webp'));
    const previous = lang === 'eu' ? 'Aitzineko argazkia' : 'Photo précédente';
    const next = lang === 'eu' ? 'Ondoko argazkia' : 'Photo suivante';
    return `<section class="album wrap" id="album" aria-labelledby="album-title">
      <div class="album-heading"><h2 id="album-title">${lang === 'eu' ? 'Ikastola iruditan' : 'L’ikastola en images'}</h2>
        <div class="album-controls" hidden>
          <button type="button" class="album-prev" aria-controls="album-track" aria-label="${previous}">${icon('arrow')}</button>
          <span class="album-count" aria-live="polite" aria-atomic="true">1 / ${photos.length}</span>
          <button type="button" class="album-next" aria-controls="album-track" aria-label="${next}">${icon('arrow')}</button>
        </div>
      </div>
      <div class="album-track" id="album-track" tabindex="0" role="group" aria-labelledby="album-title">
        ${photos.map((id,i)=>printPhoto(id,i===0)).join('')}
      </div>
    </section>`;
  }
  function associationChart() {
    const node = ([title, description], cls = '') => `<details class="chart-node ${cls}">
      <summary>${escape(title)}</summary><p>${escape(description)}</p>
    </details>`;
    const roles = t.chartRoles;
    return `<section class="school-chart" id="organigramme" aria-labelledby="chart-title">
      <div class="chart-heading">
        <h2 id="chart-title">${t.chartTitle}</h2><p class="chart-hint">${t.chartHint}</p>
        ${cut('hostoa','chart-leaf')}
      </div>
      <div class="chart-board">
        ${node(roles.assembly, 'chart-assembly')}
        <div class="chart-branches">
          ${node(roles.bureau, 'chart-bureau')}${node(roles.council, 'chart-council')}
        </div>
        <section class="chart-commissions">
          <span class="corner-spray spray-upper-right" aria-hidden="true">${petals}</span>
          <h3>${t.gatherings}</h3>
          <p>${roles.commissionIntro}</p>
          <div class="chart-missions">${t.commissions.map(entry=>node(entry)).join('')}</div>
        </section>
      </div>
    </section>`;
  }
  function schoolTeam() {
    const portraits = people => `<ul class="portraits">${people.map(({ name, photo, role, needsCutout }) =>
      `<li><span class="portrait-photo${needsCutout ? ' portrait-cutout' : ''}"><img src="${asset('taldea/'+photo+'.png')}" alt="" width="268" height="268" loading="lazy"></span>
        <strong>${name}</strong>${role === 'assistant' ? '' : `<span class="portrait-role">${t.teamRoles[role]}</span>`}
      </li>`).join('')}</ul>`;
    return `<section class="school-team wrap" id="taldea">
      <header>${cut('hostoa','team-leaf')}<h2>${t.teamNav}</h2><p>${t.teamIntro}</p>${cut('hegoa','team-wing')}</header>
      <div class="team-poster">
        <section class="team-paper">
          <span class="corner-spray spray-upper-right" aria-hidden="true">${petals}</span>
          <h3>${t.teachers}</h3>${portraits(team.filter(person => person.role !== 'assistant'))}
        </section>
        <section class="team-paper">
          <h3>${t.assistants}</h3>
          ${portraits(team.filter(person => person.role === 'assistant'))}
          <span class="corner-spray spray-lower-left" aria-hidden="true">${petals}</span>
        </section>
      </div>
    </section>`;
  }
  function immersion() {
    const scenes = t.scenes.map(([name, body], i) => `<article class="moment">
      <span class="icon-disc">${icon(['book','sun','dish'][i])}</span>
      <div><h3>${name}</h3><p>${body}</p></div>
    </article>`).join('');
    return `<section class="story wrap">
      <div class="story-intro">
        ${cut('hostoa','story-leaf')}${cut('hegoa','story-wing')}
        <h2>${t.storyTitle}</h2>
      </div>
      <div class="moments">${scenes}</div>
    </section>`;
  }
  function faq() {
    return `<section class="faq" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">${t.faqTitle}</h2>
      <div>${t.faq.map(([question, answer],i) => {
        const body = escape(answer).replace('AEK', `<a href="${t.aekUrl}" ${externalAttrs}>AEK</a>`);
        return `<details class="faq-item" id="faq-${i+1}"><summary>${escape(question)}</summary>
          <p>${body}</p>${i===t.faq.length-1 ? link(t.familyUrl,t.explore,'text-link','external') : ''}</details>`;
      }).join('')}</div>
    </section>`;
  }
  const support = `<section class="action support">
    ${cut('hazia','action-seed')}${cut('hostoa','action-leaf')}
    <div class="wrap action-inner"><div><h2>${t.gift}</h2><p>${t.giftIntro}</p></div>
      ${link(school.donations,t.giftAction,'button light','external')}</div>
  </section>`;
  const action = `<section class="action">
    ${cut('hazia','action-seed')}${cut('hostoa','action-leaf')}
    <div class="wrap action-inner"><h2>${t.quickContact}</h2>${link(url('contact'),t.contactAction,'button light')}</div>
  </section>`;

  const mobileContact = key === 'contact' || key === 'school' ? '' :
    `<div class="mobile-contact">${link(url('contact'),t.stickyContact,'button','mail')}</div>`;
  const footer = '<footer class="footer"><div class="wrap"><a class="footer-brand" href="'+url('home')+'">Errobi Ikastola</a><p>'+t.foot+'</p><a '+externalAttrs+' href="https://seaska.eus/'+lang+'">'+t.seaska+icon('external')+'</a><a '+externalAttrs+' href="https://www.instagram.com/errobi_ikastola/">Instagram'+icon('external')+'</a></div></footer>';
  const heading = (headingText=t.titles[key], extra='') => '<section class="page-head wrap"><a class="back" href="'+url('home')+'">Errobi Ikastola</a><h1>'+headingText+'</h1><p>'+description+'</p>'+extra+'</section>';
  function main() {
    switch (key) {
      case 'home':
        return poster()+immersion()+`<section class="question wrap">
          <div><h2>${t.localTitle}</h2><p>${t.schoolLocal}</p>${link(url('association'),t.parentsLink)}</div>
          ${cut('txoria','question')}
        </section>
        <section class="home-practical"><div class="wrap"><h2>${t.quick}</h2></div>${quick(true)}</section>`+album()+support;
      case 'school':
        return `<section class="school-cover"><div class="page-head wrap">
          <div><a class="back" href="${url('home')}">Errobi Ikastola</a>
            <h1>${t.schoolHeading}</h1><p>${t.schoolIntro}</p>
            <nav class="school-links" aria-label="${t.titles.school}">
              ${link('#proiektua',t.projectNav)}${link('#irakaskuntza',t.teachingNav)}${link('#taldea',t.teamNav)}
            </nav>
          </div>${printPhoto('mosaic', true)}
        </div></section>
        <section class="school-network wrap" id="proiektua">
          <div class="school-project-intro"><h2>${t.projectNav}</h2><p>${t.networkSchoolBody}</p>
            ${cut('hostoa','school-leaf')}
          </div>
          <div class="moments">
            ${t.schoolPedagogy.map(([title,text])=>`<article class="moment"><div><h3>${title}</h3><p>${text}</p></div></article>`).join('')}
          </div>
          ${link(t.schoolProjectUrl,t.schoolProjectLink,'text-link','external')}
        </section>
        <section class="school-learning wrap" id="irakaskuntza">
          <h2>${t.teachingNav}</h2>
          <div class="school-feature">
            ${printPhoto('bookBins', true)}
            <div class="school-lessons">${t.learningSteps.map(([title,text])=>`<section><h3>${title}</h3><p>${text}</p></section>`).join('')}</div>
          </div>
        </section>`+schoolTeam();
      case 'daily':
        return heading(t.dailyHeading)+quick()+`<article class="article wrap daily-story">
          <div class="editorial-spread">
            <div class="reading">${t.dailySections.map(([title,text])=>`<section><h2>${title}</h2><p>${text}</p></section>`).join('')}</div>
            <div class="daily-photo">${printPhoto('reading',true)}</div>
          </div>
          <section class="song-note"><div><h2>${t.songs}</h2><p>${t.songsIntro}</p></div>
          ${link('mailto:'+school.email+'?subject=Kantuz-liburua',t.bookLink,'text-link','mail')}</section>
          <section class="family-resources"><h2>${t.familyTitle}</h2><p>${t.familyBody}</p>
            ${link(t.familyUrl,t.familyLink,'text-link','external')}</section>
        </article>`+action;
      case 'association':
        return heading(t.assocTitle)+`<article class="article wrap association-story">
          <div class="community-spread">${printPhoto('feast', true) || printPhoto('plaque', true)}
            <div><h2>${t.assocHeading}</h2><p>${t.assocBody}</p></div>
          </div>
          ${associationChart()}
        </article>`+support;
      case 'contact':
        return heading(t.titles.contact,link(faqHref,t.faqTitle,'text-link faq-jump'))+`<article class="article wrap contact-page">
          <div class="editorial-spread contact-spread">
            <div class="reading">
              <div class="contact-options">
                <a class="contact-line" href="mailto:${school.email}"><strong>${t.emailAction}</strong><span>${school.email}</span></a>
                <a class="contact-line" href="${school.phoneHref}"><strong>${t.call}</strong><span>${school.phone}</span></a>
              </div>
              <section><h2>${t.visitPrep}</h2><p>${t.visitBody}</p></section>
              <section><h2>${t.welcomeTitle}</h2><p>${t.welcomeBody}</p></section>
            </div>
            ${printPhoto('gate', true)}
          </div>
          ${faq()}
          <section class="visit-place"><div><h2>${t.visit}</h2><address>Errobi Ikastola<br>Allée des Marronniers<br>64250 ${lang==='eu'?'Kanbo':'Cambo-les-Bains'}</address></div>
            ${link(school.map,t.directions,'button','external')}
          </section>
        </article>`;
      case 'hours': {
        const range = (start,end) => [start,end].map(time => lang==='fr' ? time.replace(':',' h ') : time).join(' – ');
        return heading(t.titles.hours,`<p>${t.careIntro}</p>`)+`<section class="article wrap schedule">
          <table><caption>${t.hoursSource}</caption>
            <thead><tr><td></td><th scope="col">${t.morning}</th><th scope="col">${t.afternoon}</th></tr></thead>
            <tbody><tr><th scope="row">${t.lessons}</th><td>${range('8:30','11:45')}</td><td>${range('13:30','16:30')}</td></tr>
              <tr><th scope="row">${t.care}</th><td>${range('7:45','8:30')}</td><td>${range('16:30','18:30')}</td></tr></tbody>
          </table>
          ${t.hourNotes.map(([q,a])=>`<section><h2>${q}</h2><p>${a}</p></section>`).join('')}
          ${link(url('contact'),t.contactAction)}</section>`;
      }
      case 'meals':
        return heading(t.mealHeading)+`<div class="article wrap meal-actions">
          ${link(school.meals,t.mealAction,'button','external')}
          <a class="text-link" href="tel:+33559936518">${t.mealContact}</a>
        </div>`;
    }
  }
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
<link rel="canonical" href="${domain+webPath(lang,key)}">
${['eu','fr'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+domain+webPath(l,key)+'">').join('\n')}
<script>
  const nav = performance.getEntriesByType('navigation')[0];
  if (nav?.type === 'back_forward' || (nav?.type !== 'reload' && document.referrer.startsWith(location.origin + '/'))) {
    document.documentElement.classList.add('internal-entry');
  }
</script>
<link rel="icon" href="${asset('errobi-medailoia.svg')}"><link rel="stylesheet" href="${asset('style.css')}">
<script defer src="${asset('navigation.js')}"></script>
<script defer src="${asset('menu.js')}"></script>
${key==='home' ? '<script defer src="'+asset('album.js')+'"></script>' : ''}
${['vendor/gsap.min.js','vendor/ScrollTrigger.min.js','motion.js'].map(s=>'<script defer src="'+asset(s)+'"></script>').join('')}
</head><body class="page-${key}"><span id="new-tab-hint" hidden>${newTab}</span><a class="skip" href="#main">${t.skip}</a>${introPrint}${header}<main id="main">${main()}</main>${footer}${mobileContact}</body></html>\n`;
}

async function generate(file, lang, page) {
  await mkdir(join(output,dirname(file)),{recursive:true});
  await writeFile(join(output,file),render(lang,page,file));
}
for (const lang of ['eu','fr']) {
  for (const page of routes) await generate(pathFor(lang,page),lang,page);
}
await generate('index.html','eu','home');
