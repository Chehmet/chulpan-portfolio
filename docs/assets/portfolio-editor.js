import { isPortfolioLink, readPortfolioDraft, savePortfolioDraft, validatePortfolio } from './portfolio.js';

export function setupPortfolioEditor(root, { published, base, lang, tr, pick, previewHref }) {
  let draft = readPortfolioDraft(base) ?? structuredClone(published);
  const bilingual = (en, ru) => ({ en, ru });
  const common = {
    title: bilingual('Title', 'Название'),
    summary: bilingual('Description', 'Описание'),
    context: bilingual('Subtitle', 'Подзаголовок'),
    date: bilingual('Date', 'Дата'),
  };
  const groups = [
    { path: ['profile'], title: tr('Profile', 'Профиль'), links: 'contacts', fields: {
      name: bilingual('Name', 'Имя'), role: bilingual('Specialisation', 'Специализация'), summary: common.summary,
      skills: bilingual('Skills', 'Навыки'), languages: bilingual('Languages', 'Языки'),
      portrait: bilingual('Photo path inside the site', 'Путь к фото внутри сайта'),
    } },
    { path: ['education'], title: tr('Education', 'Образование'), fields: {
      university: bilingual('University', 'Университет'),
      masters: bilingual('Master’s degree', 'Магистратура'), bachelor: bilingual('Bachelor’s degree', 'Бакалавриат'),
    } },
    { path: ['benchmark'], title: tr('Citation networks benchmark', 'Сравнение моделей на сетях цитирования'), links: 'links',
      fields: { title: common.title, summary: common.summary } },
  ];
  const lists = {
    featured: tr('Home', 'Главная'), experience: tr('Experience', 'Опыт'), research: tr('Research', 'Исследования'),
    teamProjects: tr('Team projects', 'Командные проекты'), personalProjects: tr('Personal projects', 'Pet-проекты'),
  };
  for (const [section, label] of Object.entries(lists)) {
    draft[section].forEach((item, index) => {
      const path = [section, index];
      groups.push({ path, title: label + ' · ' + pick(item.title), links: 'links', fields: common });
      item.modules?.forEach((module, index) => groups.push({
        path: [...path, 'modules', index], title: label + ' · ' + pick(module.title), links: 'links',
        fields: { title: common.title, summary: common.summary },
      }));
    });
  }
  root.innerHTML = `<div class="pe-site"><div class="pe-editor">
    <h2>${tr('Portfolio editor', 'Редактор портфолио')}</h2>
    <p>${tr('Save and preview edits in this browser. To publish them, download portfolio-content.json and replace it in the docs folder on GitHub.', 'Сохраните и проверьте правки в этом браузере. Для публикации скачайте portfolio-content.json и замените его в папке docs на GitHub.')}</p>
    <form>
      <div class="pe-editor-selects">
        <label>${tr('Section', 'Раздел')}<select name="section"></select></label>
        <label>${tr('Content language', 'Язык содержания')}<select name="locale"><option value="ru">Русский</option><option value="en">English</option></select></label>
      </div>
      <div class="pe-editor-fields"></div>
      <div class="pe-editor-links"></div>
      <div class="pe-editor-actions">
        <button type="submit">${tr('Save draft', 'Сохранить черновик')}</button>
        <button type="button" class="pe-editor-secondary" data-portfolio-export>${tr('Download portfolio-content.json', 'Скачать portfolio-content.json')}</button>
        <a class="button light" href="${previewHref}" target="_blank" rel="noopener">${tr('Preview draft', 'Предпросмотр черновика')}</a>
        <a class="button light" href="https://github.com/Chehmet/chulpan-portfolio/edit/main/docs/portfolio-content.json" target="_blank" rel="noopener noreferrer">${tr('Open file on GitHub', 'Открыть файл на GitHub')}</a>
      </div>
      <p class="pe-editor-status" role="status"></p>
    </form>
  </div></div>`;
  const form = root.querySelector('form');
  const selection = form.elements.section;
  const locale = form.elements.locale;
  const fields = form.querySelector('.pe-editor-fields');
  const linksPanel = form.querySelector('.pe-editor-links');
  const status = form.querySelector('[role="status"]');
  const current = () => groups[Number(selection.value)];
  const at = (data, path) => path.reduce((value, key) => value[key], data);
  const dirty = () => status.textContent = tr('Save this section to preview your edits.', 'Сохраните раздел, чтобы увидеть правки в предпросмотре.');
  for (const [index, group] of groups.entries()) selection.add(new Option(group.title, index));
  locale.value = lang;

  function control(label, name, value, type = 'text') {
    const wrapper = document.createElement('label');
    const input = document.createElement(type === 'textarea' ? 'textarea' : 'input');
    wrapper.textContent = label;
    input.name = name;
    if (type !== 'textarea') input.type = type;
    else input.rows = 3;
    input.value = value ?? '';
    wrapper.append(input);
    return wrapper;
  }

  function linkRow(item = { label: { en: '', ru: '' }, href: '' }) {
    const row = document.createElement('div');
    row.className = 'pe-editor-link-row';
    const label = control(tr('Link label', 'Название ссылки'), 'linkLabel', item.label[locale.value]);
    label.querySelector('input').dataset.otherLabel = item.label[locale.value === 'en' ? 'ru' : 'en'];
    const address = control(tr('Address', 'Адрес'), 'linkHref', item.href);
    address.querySelector('input').inputMode = 'url';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'button light';
    remove.textContent = tr('Remove link', 'Убрать ссылку');
    remove.addEventListener('click', () => { row.remove(); dirty(); });
    row.append(label, address, remove);
    return row;
  }

  function render() {
    const group = current();
    const item = at(draft, group.path);
    fields.replaceChildren(...Object.entries(group.fields).map(([name, label]) => {
      const type = name === 'summary' ? 'textarea' : name === 'date' ? 'date' : 'text';
      const value = typeof item[name] === 'string' ? item[name] : item[name]?.[locale.value];
      return control(pick(label), 'field-' + name, value, type);
    }));
    linksPanel.replaceChildren();
    if (group.links) {
      const rows = document.createElement('div');
      rows.className = 'pe-editor-link-rows';
      rows.append(...item[group.links].map(linkRow));
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'button light';
      add.textContent = tr('Add link', 'Добавить ссылку');
      add.addEventListener('click', () => {
        if (rows.children.length >= 15) return;
        const row = linkRow();
        rows.append(row);
        row.querySelector('input').focus();
      });
      linksPanel.append(rows, add);
    }
    status.textContent = '';
  }

  function save() {
    try {
      const group = current();
      const next = structuredClone(draft);
      const item = at(next, group.path);
      const language = locale.value;
      const other = language === 'ru' ? 'en' : 'ru';
      for (const name of Object.keys(group.fields)) {
        const value = form.elements['field-' + name].value.trim();
        if (['date', 'portrait'].includes(name)) item[name] = value;
        else if (value) item[name] = { [other]: item[name]?.[other] || value, [language]: value };
        else if (name === 'context') delete item[name];
        else throw new Error('Empty field');
      }
      if (group.links) {
        item[group.links] = [...linksPanel.querySelectorAll('.pe-editor-link-row')].flatMap(row => {
          const labelInput = row.querySelector('[name="linkLabel"]');
          const label = labelInput.value.trim();
          const href = row.querySelector('[name="linkHref"]').value.trim();
          if (!label && !href) return [];
          if (!label || !isPortfolioLink(href)) throw new Error('Invalid link');
          return [{ label: { [language]: label, [other]: labelInput.dataset.otherLabel || label }, href }];
        });
      }
      validatePortfolio(next);
      savePortfolioDraft(base, next);
      draft = next;
      status.textContent = tr('Saved in this browser.', 'Сохранено в этом браузере.');
      return true;
    } catch {
      status.textContent = tr('Could not save. Check the fields, links and browser storage.', 'Не удалось сохранить. Проверьте поля, ссылки и доступ браузера к хранилищу.');
      return false;
    }
  }

  form.addEventListener('input', event => { if (event.target !== selection && event.target !== locale) dirty(); });
  selection.addEventListener('change', render);
  locale.addEventListener('change', render);
  form.addEventListener('submit', event => { event.preventDefault(); save(); });
  form.querySelector('[data-portfolio-export]').addEventListener('click', () => {
    if (!save()) return;
    const blob = new Blob([JSON.stringify(draft, null, 2) + '\n'], { type: 'application/json' });
    const address = URL.createObjectURL(blob);
    const download = document.createElement('a');
    download.href = address;
    download.download = 'portfolio-content.json';
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(address), 1000);
  });
  render();
}
