import { links, studcampCertificates, publication, visaGroups } from './content.js';
import { loadPortfolio, readPortfolioDraft } from './portfolio.js';
import { renderHome } from './portfolio-home.js';

const page = document.body.dataset.page;
const pages = document.body.dataset.site === 'portfolio';
const base = document.body.dataset.base || '/';
const app = document.querySelector('#app');
const query = new URLSearchParams(location.search);
const lang = query.get('lang') === 'ru' ? 'ru' : 'en';
const tr = (en, ru) => lang === 'ru' ? ru : en;
const pick = value => typeof value === 'object' ? value[lang] : value;
let published = null;
try { published = await loadPortfolio(base); }
catch { /* The publications page can still load independently. */ }
const content = query.get('preview') === '1' ? readPortfolioDraft(base) ?? published : published;
const name = content ? pick(content.profile.name) : tr('Chulpan Valiullina', 'Чулпан Валиуллина');
const url = (path, hash = '') => `${base}${path.replace(/^\//, '')}${lang === 'ru' ? '?lang=ru' : ''}${hash}`;
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const external = (href, label, css = '') => `<a class="${css}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const validUrl = value => {
  try { const parsed = new URL(value); return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : ''; }
  catch { return ''; }
};

document.documentElement.lang = lang;
document.title = `${page === 'publications' ? tr('Publications', 'Публикации') + ' · ' : page === 'studio' ? tr('Workspace', 'Рабочий кабинет') + ' · ' : ''}${name} ${page === 'home' ? '— ' + (content ? pick(content.profile.role) : tr('Applied machine learning', 'Прикладное машинное обучение')) : ''}`.trim();

function header() {
  return `<a class="skip" href="#main">${tr('Skip to main content', 'К основному содержанию')}</a>
    <header class="top"><div class="wrap top-inner">
      <a class="brand" href="${url('/')}"><span class="brand-icon" aria-hidden="true">✳</span><span>${esc(name)}</span></a>
      <nav aria-label="${tr('Main navigation', 'Навигация по сайту')}">
        <a href="${url('/', '#work')}">${tr('Projects', 'Проекты')}</a><a href="${url('/', '#experience')}">${tr('Experience', 'Опыт')}</a>
        <a href="${url('/', '#education')}">${tr('Education', 'Образование')}</a>
        <a href="${url('/publications/')}"${page === 'publications' ? ' aria-current="page"' : ''}>${tr('Publications', 'Публикации')}</a>
      </nav>
      <div class="lang" aria-label="${tr('Language', 'Язык')}"><a data-lang="en" lang="en" href="${location.pathname}" ${lang === 'en' ? 'aria-current="true"' : ''}>EN</a><a data-lang="ru" lang="ru" href="${location.pathname}?lang=ru" ${lang === 'ru' ? 'aria-current="true"' : ''}>RU</a></div>
    </div></header>`;
}

function footer() {
  return `<footer class="footer"><div class="wrap footer-inner"><span>© 2026 ${esc(name)}</span><div class="footer-links">${external(links.linkedin, 'LinkedIn')}${external(links.github, 'GitHub')}${external(links.scholar, 'Google Scholar')}<a href="${url(pages ? '/editor/' : '/studio/')}">${pages ? tr('Publication editor', 'Редактор публикаций') : tr('Owner workspace', 'Кабинет владельца')}</a></div></div></footer>`;
}

function home() {
  if (!content) return `<main id="main" class="wrap section"><p role="status">${tr('The portfolio could not load. Please refresh the page.', 'Не удалось загрузить портфолио. Обновите страницу.')}</p></main>`;
  return renderHome(content, { base, lang, tr, pick, esc, studcampCertificates, linkTo: url });
}

const statuses = {
  published: tr('Published', 'Опубликовано'), preprint: tr('Preprint', 'Препринт'),
  working: tr('Working paper', 'Рабочая статья'), draft: tr('Private draft', 'Личный черновик'),
};

function articleCard(item) {
  const aTitle = (lang === 'ru' ? item.ruTitle || item.enTitle : item.enTitle || item.ruTitle);
  const summary = (lang === 'ru' ? item.ruSummary || item.enSummary : item.enSummary || item.ruSummary);
  const body = (lang === 'ru' ? item.ruBody || item.enBody : item.enBody || item.ruBody);
  const link = validUrl(item.url);
  return `<article class="paper" id="paper-${esc(item.id)}">
    <div class="paper-side"><span class="status-label">${esc(statuses[item.status])}</span><p>${esc(item.year)}</p></div>
    <div class="paper-main"><h2>${esc(aTitle)}</h2>${item.id === publication.id ? `<p class="original-title" lang="en">${lang === 'ru' ? esc(item.enTitle) : ''}</p>` : ''}
      <p class="authors">${esc(item.authors)}</p>${summary ? `<p>${esc(summary)}</p>` : ''}${item.venue ? `<p class="venue">${esc(item.venue)}</p>` : ''}
      ${item.doi ? `<p class="venue">DOI ${esc(item.doi)}</p>` : ''}${body ? `<details class="paper-body"><summary>${tr('Read text', 'Читать текст')}</summary><div>${esc(body)}</div></details>` : ''}
      ${link ? external(link, item.id === publication.id ? tr('Read at Springer', 'Читать на Springer') : tr('Open publication', 'Открыть материал'), 'text-link') : ''}
    </div></article>`;
}

function publications() {
  return `<main id="main"><section class="page-banner"><div class="wrap"><p class="eyebrow">${esc(name)}</p><h1>${tr('Publications', 'Публикации')}</h1><p>${tr('Research on language models and creativity, with room for preprints and working papers.', 'Исследования языковых моделей и креативности. Здесь также могут появляться препринты и рабочие статьи.')}</p>${external(links.scholar, 'Google Scholar', 'button outline')}</div></section><div class="wrap section papers" id="papers">${articleCard(publication)}</div></main>`;
}

const workspaceTitle = pages ? tr('Publication editor', 'Редактор публикаций') : tr('Workspace', 'Рабочий кабинет');
const workspaceSummary = pages ? '' : `<p>${tr('Publication editor and Global Talent checklist.', 'Редактор публикаций и чеклист Global Talent.')}</p>`;
app.innerHTML = header() + (page === 'publications' ? publications() : page === 'studio' ? `<main id="main"><section class="page-banner"><div class="wrap"><p class="eyebrow">${esc(name)}</p><h1>${workspaceTitle}</h1>${workspaceSummary}</div></section><div class="wrap section" id="studio"></div></main>` : home()) + footer();
if (page === 'studio') document.title = `${workspaceTitle} · ${name}`;

function preserveLanguageAnchors() {
  document.querySelectorAll('[data-lang]').forEach(link => {
    const params = new URLSearchParams(location.search);
    if (link.dataset.lang === 'ru') params.set('lang', 'ru');
    else params.delete('lang');
    const next = params.toString();
    link.href = `${location.pathname}${next ? '?' + next : ''}${location.hash}`;
  });
}
preserveLanguageAnchors();
window.addEventListener('hashchange', preserveLanguageAnchors);
if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());

async function api(path, options) {
  if (pages) {
    const { portfolioApi } = await import('./pages-storage.js');
    return portfolioApi(base, path, options);
  }
  const response = await fetch(`/api/${path}`, { ...options, headers: { 'Content-Type': 'application/json' } });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

if (page === 'publications') {
  api('publications').then(items => {
    document.querySelector('#papers').insertAdjacentHTML('beforeend', items.map(articleCard).join(''));
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }).catch(() => {
    document.querySelector('#papers').insertAdjacentHTML('beforeend', `<p class="notice">${tr('Additional publications are temporarily unavailable.', 'Дополнительные публикации временно недоступны.')}</p>`);
  });
}

if (page === 'studio' && document.body.dataset.site === 'portfolio') {
  const panel = document.createElement('section');
  panel.className = 'wrap section portfolio-editor-wrap';
  panel.id = 'portfolio-home';
  document.querySelector('#studio').before(panel);
  if (published) {
    const { setupPortfolioEditor } = await import('./portfolio-editor.js');
    setupPortfolioEditor(panel, { published, base, lang, tr, pick, previewHref: `${base}?preview=1${lang === 'ru' ? '&lang=ru' : ''}` });
  } else {
    panel.textContent = tr('The portfolio editor could not load its content.', 'Не удалось загрузить содержание для редактора портфолио.');
  }
}

if (page === 'studio') {
  import('./studio.js').then(({ setupStudio }) => setupStudio({
    root: document.querySelector('#studio'), tr, pick, esc, links, visaGroups, statuses, api, articleCard, url,
    ...(pages ? { pages: 'portfolio' } : {}),
  }));
}
