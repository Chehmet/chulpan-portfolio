export function isPortfolioLink(value) {
  if (typeof value !== 'string' || value.length > 1000) return false;
  if (/^#[a-z][a-z\d-]*$/i.test(value)) return true;
  try { return ['http:', 'https:', 'mailto:', 'tel:'].includes(new URL(value).protocol); }
  catch { return false; }
}

export function isPortraitPath(value) {
  return typeof value === 'string' && /^assets\/[a-z\d][a-z\d._-]*\.(?:png|jpe?g|webp|avif)$/i.test(value);
}

export function validatePortfolio(value) {
  const bilingual = (text, max = 800) => text && ['ru', 'en'].every(key => typeof text[key] === 'string' && text[key].trim() && text[key].length <= max);
  const list = (items, check, limit = 30) => Array.isArray(items) && items.length <= limit && items.every(check);
  const link = item => item && bilingual(item.label, 150) && isPortfolioLink(item.href);
  const card = (item, withId) => item && (!withId || /^[a-z\d]+(?:-[a-z\d]+)*$/.test(item.id) && typeof item.id === 'string') &&
    bilingual(item.title, 150) && bilingual(item.summary) && (!item.context || bilingual(item.context, 150)) &&
    (!item.date || typeof item.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.date) && Number.isFinite(Date.parse(item.date)) &&
      new Date(item.date).toISOString().slice(0, 10) === item.date) &&
    list(item.links, link, 15) && (!item.modules || list(item.modules, module => card(module, false), 12));
  const { profile, education, benchmark } = value ?? {};
  const valid = profile && education && benchmark &&
    ['name', 'role', 'summary', 'skills', 'languages'].every(key => bilingual(profile[key], key === 'summary' ? 800 : 200)) &&
    isPortraitPath(profile.portrait) && list(profile.contacts, link, 15) &&
    ['university', 'masters', 'bachelor'].every(key => bilingual(education[key], 200)) &&
    ['featured', 'experience', 'teamProjects', 'research', 'personalProjects'].every(key =>
      list(value[key], item => card(item, true)) && new Set(value[key].map(item => item.id)).size === value[key].length) &&
    bilingual(benchmark.title, 150) && bilingual(benchmark.summary) && list(benchmark.links, link, 15) &&
    list(benchmark.results, result => result && typeof result.label === 'string' && result.label.trim() && result.label.length <= 100 &&
      Number.isFinite(result.accuracy) && result.accuracy >= 0 && result.accuracy <= 100, 12);
  if (!valid) throw new Error('Invalid portfolio content');
  return value;
}

const draftKey = base => 'cv-pages:v1:' + new URL(base, location.href).pathname + ':portfolio-draft';

export function readPortfolioDraft(base) {
  try { return validatePortfolio(JSON.parse(localStorage.getItem(draftKey(base)))); }
  catch { return null; }
}

export function savePortfolioDraft(base, value) {
  localStorage.setItem(draftKey(base), JSON.stringify(validatePortfolio(value)));
}

export async function loadPortfolio(base) {
  const response = await fetch(`${base}portfolio-content.json`, { cache: 'no-cache' });
  if (!response.ok) throw new Error('Portfolio content unavailable');
  return validatePortfolio(await response.json());
}
