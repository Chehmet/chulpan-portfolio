export function renderHome(content, { base, lang, tr, pick, esc, studcampCertificates, linkTo }) {
  const { profile, education, featured, experience, research, benchmark, teamProjects, personalProjects } = content;
  const text = value => esc(pick(value));
  const copy = items => (items ?? []).map(item => {
    const external = /^https?:/i.test(item.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${esc(item.href)}"${external}>${text(item.label)}</a>`;
  }).join('');
  const links = items => items.length ? `<div class="pe-links">${copy(items)}</div>` : '';
  const heading = (id, value) => `<h2 id="${id}">${value}</h2>`;
  const context = item => item.context ? `<p class="pe-kicker">${text(item.context)}</p>` : '';
  const ordered = items => [...items].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  const dateFormat = new Intl.DateTimeFormat(lang === 'ru' ? 'ru' : 'en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const month = value => value ? `<time datetime="${esc(value)}">${esc(dateFormat.format(new Date(value)))}</time>` : '';
  const byLang = new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-GB', { maximumFractionDigits: 2 });
  const body = item => `${context(item)}<h3>${text(item.title)}</h3><p>${text(item.summary)}</p>${links(item.links)}`;
  const card = item => `<article class="pe-card">${body(item)}${item.modules?.length ? `
    <div class="pe-modules">${item.modules.map(module => `<div><h4>${text(module.title)}</h4><p>${text(module.summary)}</p>${links(module.links)}</div>`).join('')}</div>` : ''}</article>`;

  return `<div id="portfolio-home"><main class="pe-site" id="main"><div class="pe-content">
    <section class="pe-overview" aria-labelledby="hero-title">
      <div class="pe-profile">
        <div class="pe-intro">
          <p class="pe-kicker">${text(profile.role)}</p>
          <h1 id="hero-title">${text(profile.name)}</h1>
          <div class="pe-education" aria-labelledby="university-name">
            <h2 id="university-name">${text(education.university)}</h2>
            <p class="pe-masters">${text(education.masters)}</p>
            <p class="pe-bachelor">${text(education.bachelor)}</p>
          </div>
          <p class="pe-subtitle">${text(profile.summary)}</p>
        </div>
        <img class="pe-portrait" src="${esc(base + profile.portrait)}" width="1086" height="1448" fetchpriority="high" alt="${text(profile.name)} · ${tr('graduation portrait', 'выпускной портрет')}">
        <div class="pe-profile-foot">
          <p class="pe-stack">${text(profile.skills)}</p>
          <nav class="pe-links" aria-label="${tr('Contacts', 'Контакты')}">${copy(profile.contacts)}</nav>
          <p class="pe-language-list">${text(profile.languages)}</p>
        </div>
      </div>
      <aside class="pe-evidence" aria-labelledby="evidence-title">
        ${heading('evidence-title', tr('Research and engineering work', 'Исследования и инженерная работа'))}
        ${featured.map(item => `<article>${body(item)}</article>`).join('')}
      </aside>
    </section>

    <section class="pe-section" id="experience" aria-labelledby="experience-title">
      ${heading('experience-title', tr('Relevant experience', 'Релевантный опыт'))}
      <div class="pe-grid">${experience.map(card).join('')}</div>
    </section>
    <section class="pe-section" id="research" aria-labelledby="research-title">
      ${heading('research-title', tr('Research', 'Исследования'))}
      <div class="pe-grid pe-research">
        ${research.map(card).join('')}
        <figure class="pe-chart pe-gnn" aria-labelledby="benchmark-title" aria-describedby="benchmark-summary">
          <figcaption id="benchmark-title">${text(benchmark.title)}</figcaption>
          <p id="benchmark-summary" class="pe-chart-note">${text(benchmark.summary)}</p>
          <dl class="pe-bars">${benchmark.results.map(result => `<div>
            <dt>${esc(result.label)}</dt><dd><span class="pe-track" aria-hidden="true"><i style="--width:${result.accuracy}%"></i></span><strong>${byLang.format(result.accuracy)}%</strong></dd>
          </div>`).join('')}</dl>
          <div class="pe-scale" aria-hidden="true"><span><i>0%</i><i>50%</i><i>100%</i></span></div>
          ${links(benchmark.links)}
        </figure>
      </div>
      <p class="pe-publications-link"><a href="${linkTo('/publications/')}">${tr('All publications', 'Все публикации')}</a></p>
    </section>
    <section class="pe-section" id="work" aria-labelledby="work-title">
      ${heading('work-title', tr('Team projects', 'Командные проекты'))}
      <div class="pe-team">${ordered(teamProjects).map(item => `<article>${month(item.date)}<div>${body(item)}</div></article>`).join('')}</div>
    </section>
    <section class="pe-section" id="personal-projects" aria-labelledby="personal-title">
      ${heading('personal-title', tr('Personal projects', 'Pet-проекты'))}
      ${ordered(personalProjects).map(card).join('')}
    </section>
    <section class="pe-section" id="education" aria-labelledby="education-title">
      ${heading('education-title', tr('Education and achievements', 'Образование и достижения'))}
      <div class="pe-grid">
        <article class="pe-card"><h3>${tr('University coursework', 'Университетские курсы')}</h3>
          <ul class="plain"><li>Advanced Statistics</li><li>Statistical Techniques for Large Language Models</li>
          <li>${tr('Optimisation: convexity, constraints and optimality conditions', 'Оптимизация: выпуклость, ограничения и условия оптимальности')}</li></ul>
        </article>
        <article class="pe-card"><h3>${tr('Hackathons and training', 'Хакатоны и обучение')}</h3>
          <ul class="plain">
            <li>${tr('3rd place · Invian × Innopolis University Startup Studio Hackathon', '3-е место · хакатон «Инвиан» и Стартап-студии Иннополиса')}</li>
            <li>MTS True Tech Hack · InnoGlobalHack · EESTech Challenge · IT Purple Hack</li>
            <li>${tr('Yandex Lyceum certificate · 2018–2020', 'Сертификат Яндекс Лицея · 2018–2020')}</li>
          </ul>
        </article>
      </div>
      <section class="pe-section" id="studcamp-certificates" aria-labelledby="studcamp-title">
        ${heading('studcamp-title', tr('Yandex Studcamp certificates', 'Сертификаты Студкемпов Яндекса'))}
        <div class="certificate-grid">${studcampCertificates.map(item => {
          const src = esc(base + 'assets/' + item.image);
          return `<article class="education certificate">
            <a class="certificate-image" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${tr('Certificate of participation', 'Сертификат участника')} · ${text(item.name)}" width="989" height="1400" loading="lazy"></a>
            <div class="certificate-caption"><p>${text(item.school)}</p><h3>${text(item.name)}</h3>
              <p>№ ${esc(item.number)} · ${tr('72 hours', '72 часа')}</p>
              <a class="text-link" href="${esc(item.verify)}" target="_blank" rel="noopener noreferrer">${tr('Verify with Yandex', 'Проверить у Яндекса')}</a>
            </div>
          </article>`;
        }).join('')}</div>
      </section>
    </section>
  </div></main></div>`;
}
