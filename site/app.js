import { categories, experience, links, projects, profile, skills, githubStats, studcampCertificates, publication, visaGroups } from './content.js';

const page = document.body.dataset.page;
const pages = document.body.dataset.site === 'portfolio';
const base = document.body.dataset.base || '/';
const app = document.querySelector('#app');
const query = new URLSearchParams(location.search);
const lang = query.get('lang') === 'ru' ? 'ru' : 'en';
const tr = (en, ru) => lang === 'ru' ? ru : en;
const pick = value => typeof value === 'object' ? value[lang] : value;
const name = tr('Chulpan Valiullina', 'Чулпан Валиуллина');
const url = (path, hash = '') => `${base}${path.replace(/^\//, '')}${lang === 'ru' ? '?lang=ru' : ''}${hash}`;
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const tags = items => `<ul class="tags">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
const external = (href, label, css = '') => `<a class="${css}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const validUrl = value => {
  try { const parsed = new URL(value); return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : ''; }
  catch { return ''; }
};

document.documentElement.lang = lang;
document.title = `${page === 'publications' ? tr('Publications', 'Публикации') + ' · ' : page === 'studio' ? tr('Workspace', 'Рабочий кабинет') + ' · ' : ''}${name} ${page === 'home' ? '— ' + tr('AI engineering & data analytics', 'AI-разработка и аналитика данных') : ''}`.trim();

function header() {
  return `<a class="skip" href="#main">${tr('Skip to main content', 'К основному содержанию')}</a>
    <header class="top"><div class="wrap top-inner">
      <a class="brand" href="${url('/')}"><span class="brand-icon" aria-hidden="true">✳</span><span>${name}</span></a>
      <nav aria-label="${tr('Main navigation', 'Навигация по сайту')}">
        <a href="${url('/', '#work')}">${tr('Projects', 'Проекты')}</a><a href="${url('/', '#experience')}">${tr('Experience', 'Опыт')}</a>
        <a href="${url('/', '#education')}">${tr('Education', 'Образование')}</a>
        <a href="${url('/publications/')}"${page === 'publications' ? ' aria-current="page"' : ''}>${tr('Publications', 'Публикации')}</a>
      </nav>
      <div class="lang" aria-label="${tr('Language', 'Язык')}"><a data-lang="en" lang="en" href="${location.pathname}" ${lang === 'en' ? 'aria-current="true"' : ''}>EN</a><a data-lang="ru" lang="ru" href="${location.pathname}?lang=ru" ${lang === 'ru' ? 'aria-current="true"' : ''}>RU</a></div>
    </div></header>`;
}

function footer() {
  return `<footer class="footer"><div class="wrap footer-inner"><span>© 2026 ${name}</span><div class="footer-links">${external(links.linkedin, 'LinkedIn')}${external(links.github, 'GitHub')}${external(links.scholar, 'Google Scholar')}<a href="${url(pages ? '/editor/' : '/studio/')}">${pages ? tr('Publication editor', 'Редактор публикаций') : tr('Owner workspace', 'Кабинет владельца')}</a></div></div></footer>`;
}

const title = (id, heading, copy = '') => `<div class="section-heading"><h2 id="${id}">${heading}</h2>${copy ? `<p>${copy}</p>` : ''}</div>`;


function contactLinks() {
  return [
    `<a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>`,
    `<a href="tel:${esc(profile.phone)}">${esc(profile.phoneLabel)}</a>`,
    external(profile.telegram, 'Telegram'),
    external(links.linkedin, 'LinkedIn'),
    external(links.github, 'GitHub'),
    ...(profile.vk ? [external(profile.vk, 'ВКонтакте')] : []),
  ].join('');
}

function profileOverview() {
  const metrics = [
    [githubStats.publicRepos, tr('public repositories', 'публичных репозиториев')],
    [githubStats.sourceRepos, tr('non-fork repositories', 'репозитория без форка')],
    [githubStats.followers, tr('followers', 'подписчиков')],
    [githubStats.stars, tr('repository stars', 'звезды в репозиториях')],
  ];
  const dateFormat = new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
  const checked = dateFormat.format(new Date(githubStats.checked));
  return `<section class="wrap profile-overview" id="overview" aria-labelledby="hero-title">
    <div class="profile-identity">
      <img class="portrait" src="${base}assets/portrait.jpg" width="960" height="1280" fetchpriority="high" alt="${tr('Chulpan Valiullina at her Innopolis University graduation', 'Чулпан Валиуллина на выпускном Университета Иннополис')}">
      <div class="profile-name">
        <p class="profile-role">${tr('AI / ML engineering · Data analytics', 'AI / ML-разработка · Аналитика данных')}</p>
        <h1 id="hero-title">${name}</h1>
        <p class="profile-summary">${tr('I evaluate LLMs, build Python services and analyse product experiments.', 'Оцениваю LLM, разрабатываю сервисы на Python и анализирую продуктовые эксперименты.')}</p>
      </div>
      <div class="profile-details">
        <nav class="contact-links" id="contacts" aria-label="${tr('Contact links', 'Контакты')}">${contactLinks()}</nav>
        <p class="languages"><strong>${tr('Languages', 'Языки')}</strong> ${profile.languages.map(pick).join(' · ')}</p>
        <div class="proof-links">
          <a href="#experience">${tr('T-Bank · MWS AI', 'Т-Банк · MWS AI')}</a>
          <a href="#education">${tr('Innopolis University', 'Университет Иннополис')}</a>
          <a href="${url('/publications/')}">Springer · AINA 2026</a>
        </div>
      </div>
    </div>
    <aside class="github-overview" aria-labelledby="github-heading">
      <div class="github-heading"><h2 id="github-heading">GitHub</h2>${external(links.github, '@Chehmet')}</div>
      <dl class="github-metrics">${metrics.map(([count, label]) => `<div><dt>${label}</dt><dd>${count}</dd></div>`).join('')}</dl>
      <p class="github-meta">${githubStats.languages.join(' · ')}<br><time datetime="${githubStats.checked}">${checked}</time></p>
    </aside>
    <div class="skill-overview" aria-label="${tr('Key skills', 'Ключевые навыки')}">
      ${skills.map(skill => `<details><summary><strong>${pick(skill.name)}</strong><span>${pick(skill.summary)}</span></summary><p>${pick(skill.detail)}</p></details>`).join('')}
    </div>
    <nav class="profile-featured" aria-label="${tr('Featured projects', 'Ключевые проекты')}">
      <strong>${tr('Featured projects', 'Ключевые проекты')}</strong>
      <a href="#project-rag">RAG · Quran Chat Assistant</a>
      <a href="#project-payments">${tr('Product analytics · A/B test', 'Продуктовая аналитика · A/B-тест')}</a>
      <a href="#project-language">NLP · Springer</a>
    </nav>
  </section>`;
}

function projectCard(project) {
  const source = project.source ? pick(project.source) : 'GitHub';
  const result = project.id === 'payments' ? `<p class="case-result">${tr('+14.75 pp in conversion · case dataset', '+14,75 п. п. к конверсии · данные кейса')}</p>` : '';
  return `<article class="project" id="project-${project.id}" data-categories="${project.category.join(' ')}">
    <div class="project-content">
      <p class="eyebrow">${pick(project.type)}</p><h3>${pick(project.name)}</h3>
      <p>${pick(project.summary)}</p>${result}${tags(project.tools)}
      <details><summary>${tr('Methods and contribution', 'Методы и личный вклад')}</summary><p>${pick(project.detail)}</p></details>
      ${project.url ? external(project.url, source, 'text-link') : ''}
    </div>
  </article>`;
}

function home() {
  return `<main id="main">
    ${profileOverview()}
    <section class="wrap section" id="work" aria-labelledby="work-title">
      ${title('work-title', tr('Projects', 'Проекты'))}
      <div class="filter" aria-label="${tr('Filter projects by area', 'Фильтр проектов по направлению')}">${Object.entries(categories).map(([id, label]) => `<button data-filter="${id}" aria-pressed="${id === 'all'}">${pick(label)}</button>`).join('')}</div>
      <div class="project-grid">${projects.map(projectCard).join('')}</div>
    </section>
    <section class="experience-shell" id="experience"><div class="wrap section experience-layout">
      ${title('experience-title', tr('Experience', 'Опыт работы'))}
      <div class="timeline" aria-labelledby="experience-title">${experience.map(item => `<article><div class="timeline-heading"><div><p class="eyebrow">${pick(item.role)}</p><h3>${pick(item.name)}</h3></div>${item.context ? `<span>${pick(item.context)}</span>` : ''}</div><p>${pick(item.text)}</p>${tags(item.tags)}</article>`).join('')}</div>
    </div></section>
    <section class="wrap section" id="education">
      ${title('education-title', tr('Education & achievements', 'Образование и достижения'))}
      <div class="education-grid">
        <article class="education main-edu"><p class="eyebrow">${tr('DEGREES', 'ОБРАЗОВАНИЕ')}</p><h3>${tr('Innopolis University', 'Университет Иннополис')}</h3><dl><div><dt>${tr('Master’s studies', 'Магистратура')}</dt><dd>${tr('Data Analysis and Engineering', 'Анализ и инженерия данных')}</dd></div><div><dt>${tr('Bachelor’s degree', 'Бакалавриат')}</dt><dd>${tr('Computer Science and Computer Engineering, Data Analysis and Artificial Intelligence track', 'Информатика и вычислительная техника, профиль «Анализ данных и искусственный интеллект»')}</dd></div></dl></article>
        <article class="education"><p class="eyebrow">${tr('UNIVERSITY COURSEWORK', 'УНИВЕРСИТЕТСКИЕ КУРСЫ')}</p><h3>${tr('Statistics & optimisation', 'Статистика и оптимизация')}</h3><ul class="plain"><li>Advanced Statistics</li><li>Statistical Techniques for Large Language Models</li><li>${tr('Optimisation: convexity, constraints and optimality conditions', 'Оптимизация: выпуклость, ограничения и условия оптимальности')}</li></ul></article>
        <article class="education"><p class="eyebrow">${tr('INTENSIVE PROGRAMMES · 2025', 'ИНТЕНСИВЫ · 2025')}</p><h3>${tr('Yandex Studcamps', 'Студкемпы Яндекса')}</h3><ul class="plain studcamps"><li>Data Management <span>${external('https://github.com/Chehmet/StudcampITMO', tr('ITMO project', 'Проект ИТМО'))}</span></li><li>NLP <span>${external('https://github.com/Chehmet/StudcampNGU', tr('NSU project', 'Проект НГУ'))}</span></li><li>Generative AI & Robots</li></ul>${external('https://education.yandex.ru/projects/studcamp', tr('Yandex programme overview', 'Официальная страница Студкемпов'), 'text-link')}</article>
        <article class="education"><p class="eyebrow">${tr('HACKATHONS & CERTIFICATES', 'ХАКАТОНЫ И СЕРТИФИКАТЫ')}</p><h3>${tr('Competition & training', 'Соревнования и обучение')}</h3><ul class="plain"><li><strong>${tr('3rd place', '3-е место')}</strong> · ${tr('Invian × Innopolis University Startup Studio Hackathon', 'хакатон «Инвиан» и Стартап-студии Университета Иннополис')}</li><li>${tr('MTS True Tech Hack · participant certificate, 2026', 'МТС True Tech Hack · сертификат участника, 2026')}</li><li>${tr('InnoGlobalHack and EESTech Challenge · participant certificates, 2024', 'InnoGlobalHack и EESTech Challenge · сертификаты участника, 2024')}</li><li>${tr('IT Purple Hack · participant certificate', 'IT Purple Hack · сертификат участника')}</li><li>${tr('Yandex Lyceum certificate · 2018–2020', 'Сертификат Яндекс Лицея · 2018–2020')}</li></ul></article>
      </div>
    </section>
    <section class="wrap certificate-section" id="studcamp-certificates" aria-labelledby="studcamp-title">
      ${title('studcamp-title', tr('Yandex Studcamp certificates', 'Сертификаты Студкемпов Яндекса'))}
      <div class="certificate-grid">${studcampCertificates.map(item => {
        const src = `${base}assets/${item.image}`;
        const name = pick(item.name);
        return `<article class="education certificate"><a class="certificate-image" href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(tr('Certificate of participation: ', 'Сертификат участника: ') + name)}" width="989" height="1400" loading="lazy"></a><div class="certificate-caption"><p>${esc(pick(item.school))}</p><h3>${esc(name)}</h3><p>№ ${item.number} · ${tr('72 hours', '72 часа')}</p>${external(item.verify, tr('Verify with Yandex', 'Проверить у Яндекса'), 'text-link')}</div></article>`;
      }).join('')}</div>
    </section>
    <section class="wrap section publication-feature"><div><p class="eyebrow">Springer · AINA 2026</p><h2>${tr('Research', 'Исследования')}</h2><p>${tr('Eight linguistic markers for comparing human-written and LLM-generated text.', 'Восемь языковых маркеров для сравнения текстов людей и языковых моделей.')}</p></div><div class="publication-actions"><a class="button dark" href="${url('/publications/')}">${tr('Publications', 'Публикации')}</a>${external(links.scholar, 'Google Scholar', 'button light')}</div></section>
  </main>`;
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
  return `<main id="main"><section class="page-banner"><div class="wrap"><p class="eyebrow">${name}</p><h1>${tr('Publications', 'Публикации')}</h1><p>${tr('Research on language models and creativity, with room for preprints and working papers.', 'Исследования языковых моделей и креативности. Здесь также могут появляться препринты и рабочие статьи.')}</p>${external(links.scholar, 'Google Scholar', 'button outline')}</div></section><div class="wrap section papers" id="papers">${articleCard(publication)}</div></main>`;
}

const workspaceTitle = pages ? tr('Publication editor', 'Редактор публикаций') : tr('Workspace', 'Рабочий кабинет');
const workspaceSummary = pages ? '' : `<p>${tr('Publication editor and Global Talent checklist.', 'Редактор публикаций и чеклист Global Talent.')}</p>`;
app.innerHTML = header() + (page === 'publications' ? publications() : page === 'studio' ? `<main id="main"><section class="page-banner"><div class="wrap"><p class="eyebrow">${name}</p><h1>${workspaceTitle}</h1>${workspaceSummary}</div></section><div class="wrap section" id="studio"></div></main>` : home()) + footer();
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

app.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]') || (event.target.closest('.profile-featured a') && app.querySelector('[data-filter="all"]'));
  if (!button) return;
  for (const filter of app.querySelectorAll('[data-filter]')) filter.setAttribute('aria-pressed', filter === button);
  for (const card of app.querySelectorAll('[data-categories]')) card.hidden = button.dataset.filter !== 'all' && !card.dataset.categories.split(' ').includes(button.dataset.filter);
});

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

if (page === 'studio') {
  import('./studio.js').then(({ setupStudio }) => setupStudio({
    root: document.querySelector('#studio'), tr, pick, esc, links, visaGroups, statuses, api, articleCard, url,
    ...(pages ? { pages: 'portfolio' } : {}),
  }));
}
