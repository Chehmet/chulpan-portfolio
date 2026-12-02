const t = (en, ru) => ({ en, ru });

export const studcampCertificates = [
  { image: 'cert-studcamp-itmo.webp', school: t('ITMO University', 'Университет ИТМО'), name: t('Data Management', 'Управление данными'), number: '2025-03002-12', verify: 'https://education.yandex.ru/profile/docs?id=82a9311a-f6b0-4c91-8dfd-40894f115078' },
  { image: 'cert-studcamp-nsu.webp', school: t('Novosibirsk State University', 'Новосибирский государственный университет'), name: t('Natural Language Processing', 'Обработка естественного языка'), number: '2025-03008-11', verify: 'https://education.yandex.ru/profile/docs?id=7e449b78-5d35-40db-8eba-07db5f3b3caa' },
  { image: 'cert-studcamp-mipt.webp', school: t('Moscow Institute of Physics and Technology', 'Московский физико-технический институт'), name: t('Generative AI & Robots', 'Генеративный ИИ и роботы'), number: '2025-03001-007', verify: 'https://education.yandex.ru/profile/docs?id=57c5a32a-9cd4-474f-b5a5-4eb9ec200122' },
];

export const links = {
  github: 'https://github.com/Chehmet',
  linkedin: 'https://www.linkedin.com/in/chulpan-valiullina-071aa3300/',
  scholar: 'https://scholar.google.com/citations?user=DrgQHDQAAAAJ&hl=en',
  chapter: 'https://link.springer.com/chapter/10.1007/978-3-032-23286-1_7',
  gov: 'https://www.gov.uk/global-talent-digital-technology',
  eligibility: 'https://www.gov.uk/global-talent-digital-technology/eligibility',
  evidence: 'https://www.gov.uk/global-talent-digital-technology/documents-you-need-to-apply-endorsement',
  rules: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-global-talent',
  stage2: 'https://www.gov.uk/global-talent',
  technation: 'https://technation.io/global-talent-visa/',
};

export const publication = {
  id: 'cognitive-linguistic-markers', status: 'published', year: '2026',
  enTitle: 'A Quantitative Framework for Profiling Cognitive-Linguistic Markers Across Text Genres',
  ruTitle: 'Количественная оценка когнитивно-лингвистических маркеров в текстах разных жанров',
  enSummary: 'We measured eight markers of linguistic creativity to compare styles across human-written and LLM-generated texts.',
  ruSummary: 'Мы измерили восемь маркеров языковой креативности, чтобы сравнить стили текстов людей и языковых моделей.',
  authors: 'Chulpan Valiullina, Marko Pezer, Manuel Mazzara',
  venue: 'Springer · AINA 2026 · pp. 75–86', url: links.chapter,
  doi: '10.1007/978-3-032-23286-1_7',
};

export const visaGroups = [
  { name: t('Route and recognition', 'Маршрут и признание'), tasks: [
    ['route', t('Choose the route and profile', 'Выбрать маршрут и профиль'), t('Compare Exceptional Promise and Exceptional Talent and assess the technical or business profile. Promise is a starting point to investigate if you are early in your tech career.', 'Сравните Exceptional Promise и Exceptional Talent, затем оцените технический или бизнес-профиль. На раннем этапе карьеры можно начать с изучения Exceptional Promise.')],
    ['recognition', t('Show recognition in the past five years', 'Собрать подтверждения признания за последние пять лет'), t('Plan at least two distinct pieces of evidence. For the Invian hackathon’s third-place diploma, collect the official results, competition scope and evidence of your individual contribution. Check whether each piece independently supports recognition.', 'Запланируйте минимум два разных доказательства. К диплому за 3-е место на хакатоне «Инвиан» подберите официальные результаты, сведения о масштабе конкурса и подтверждение личного вклада. Проверьте, показывает ли каждый документ признание в отрасли.')],
  ] },
  { name: t('Optional criteria', 'Критерии на выбор'), tasks: [
    ['innovation', t('Innovation', 'Инновации'), t('If selected, document a novel product or contribution in a new digital field and independently substantiate your role. Prepare two distinct items.', 'Если выберете этот критерий, покажите инновационный продукт или вклад в новую цифровую область и независимо подтвердите свою роль. Подготовьте два разных доказательства.')],
    ['external', t('Contribution outside work', 'Вклад вне основной работы'), t('If selected, collect two records, such as documented open-source adoption or peer recognition for sustained work.', 'Если выберете этот критерий, соберите два подтверждения. Например, сведения об использовании открытого проекта или признание коллегами длительного вклада.')],
    ['impact', t('Contribution to a product-led technology company', 'Вклад в продуктовую технологическую компанию'), t('If selected, gather two pieces that show your individual contribution and impact. Check if you can cite approved and attributable evidence from your T-Bank internship.', 'Если выберете этот критерий, соберите два подтверждения личного вклада и результата. Уточните, какие материалы по стажировке в Т-Банке разрешено раскрывать и можно ли подтвердить вашу роль.')],
    ['research', t('Academic contribution', 'Вклад в исследования'), t('If selected, start with the Springer chapter and seek separate evidence of your own contribution or relevant expert recognition. Two pieces are required for a selected criterion.', 'Если выберете этот критерий, начните с главы Springer. Подберите отдельное подтверждение личного вклада или признания профильным экспертом. Для выбранного критерия нужны два доказательства.')],
  ] },
  { name: t('Endorsement documents', 'Документы для endorsement'), tasks: [
    ['cv', t('Prepare career and publication CV', 'Подготовить CV с опытом и публикациями'), t('Up to three A4 sides. Reconcile employer names, dates, roles and findings, and add the Springer citation.', 'До трёх страниц A4. Сверьте названия работодателей, сроки, роли и результаты. Добавьте ссылку на публикацию Springer.')],
    ['referees', t('Obtain three recommendation letters', 'Получить три рекомендательных письма'), t('Use three established digital-tech experts who have known your work for at least 12 months. Give each distinct examples. Check dates, signatures, contacts, credentials and the three-side limit per letter.', 'Нужны три признанных эксперта в digital tech, знакомых с вашей работой минимум 12 месяцев. Подберите разные примеры для каждого. Проверьте даты, подписи, контакты, квалификацию авторов и лимит в три страницы на письмо.')],
    ['uk', t('Explain planned UK contribution', 'Описать будущий вклад в Великобритании'), t('Describe plans for digital technology work in the UK and give referees enough detail to explain your expected contribution.', 'Опишите планы работы в британском digital tech и дайте рекомендателям конкретику, чтобы они могли объяснить ожидаемый вклад.')],
    ['business', t('Check founder or senior executive evidence', 'Проверить требования для основателей и руководителей'), t('If you held a relevant founder or senior executive role in the last five years, collect proof of the connection. Otherwise mark this item as not applicable.', 'Если за последние пять лет вы были основателем или топ-руководителем технологической компании, соберите подтверждение. В остальных случаях отметьте «Не применимо».')],
    ['bundle', t('Audit the evidence bundle', 'Проверить комплект доказательств'), t('Choose two optional criteria and allocate two distinct pieces to each, plus two for recognition. Maximum 10 evidence documents, up to three A4 sides each. One document can support only one criterion. CV and letters sit outside the limit.', 'Выберите два дополнительных критерия, выделите по два разных доказательства на каждый и ещё два на признание. Максимум 10 документов до трёх страниц А4 каждый. Один документ относится к одному критерию. CV и письма идут отдельно.')],
  ] },
  { name: t('Submission', 'Подача'), tasks: [
    ['endorsement', t('Submit the endorsement application', 'Подать заявку на endorsement'), t('Recheck the current guidance, translations and submission instructions. The Home Office forwards digital technology endorsement applications to Tech Nation.', 'Перед подачей сверьте актуальные правила, требования к переводам и порядок подачи. Home Office передаёт заявки по digital technology в Tech Nation.')],
    ['visa', t('Complete the visa application', 'Подать заявление на визу'), t('If applying after endorsement, submit Stage 2 within three months of the endorsement letter. Check the form and document list for your situation on GOV.UK.', 'Если подаёте после endorsement, отправьте заявление на визу в течение трёх месяцев с даты письма. Проверьте актуальную форму и перечень документов для вашей ситуации на GOV.UK.')],
  ] },
];
