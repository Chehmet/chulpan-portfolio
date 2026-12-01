export const categories = {
  "all": {
    "en": "All work",
    "ru": "Все работы"
  },
  "analytics": {
    "en": "Analytics",
    "ru": "Аналитика"
  },
  "engineering": {
    "en": "Engineering",
    "ru": "Разработка"
  },
  "research": {
    "en": "Research",
    "ru": "Исследования"
  }
};

export const experience = [
  {
    "name": {
      "en": "T-Bank",
      "ru": "Т-Банк"
    },
    "role": {
      "en": "Backend engineering intern",
      "ru": "Стажёрка backend-разработки"
    },
    "context": {
      "en": "3-month internship",
      "ru": "Стажировка · 3 месяца"
    },
    "text": {
      "en": "Developed Python components for an internal AI agent and wrote automated checks to see whether different user phrasings triggered the intended workflow.",
      "ru": "Дорабатывала Python-компоненты внутреннего AI-агента и писала автоматические проверки, чтобы выяснить, запускают ли разные формулировки запроса нужный сценарий."
    },
    "tags": [
      "Python",
      "Agent evaluation",
      "Git"
    ]
  },
  {
    "name": "MWS AI",
    "role": "AI Engineer",
    "context": {
      "en": "Feb–May 2026",
      "ru": "Февраль–май 2026"
    },
    "text": {
      "en": "Evaluated LLMs online and offline, traced patterns in model errors and tested changes to input features for product tasks.",
      "ru": "Оценивала LLM онлайн и офлайн, искала закономерности в ошибках модели и проверяла изменения входных признаков для продуктовых задач."
    },
    "tags": [
      "Python",
      "LLM evaluation",
      "Error analysis"
    ]
  },
  {
    "name": {
      "en": "Along",
      "ru": "Алонг"
    },
    "role": "AI Engineer",
    "context": {
      "en": "Aug 2025–Jan 2026",
      "ru": "Август 2025 — январь 2026"
    },
    "text": {
      "en": "Developed and maintained AI agent workflows for data processing and user interactions. Analysed experiments and adjusted prompts and scenarios.",
      "ru": "Разрабатывала и поддерживала сценарии AI-агентов для обработки данных и диалогов с пользователями. Анализировала эксперименты, дорабатывала промпты и логику сценариев."
    },
    "tags": [
      "LLM",
      "n8n",
      "JSON",
      "Experiment analysis"
    ]
  },
  {
    "name": {
      "en": "B-Rain Solutions",
      "ru": "Б-Рейн Солюшенс"
    },
    "role": {
      "en": "ML Engineer · Computer Vision",
      "ru": "ML Engineer · компьютерное зрение"
    },
    "context": {
      "en": "Oct 2024–Aug 2025",
      "ru": "Октябрь 2024 — август 2025"
    },
    "text": {
      "en": "Worked on classification, CLIP and DBSCAN semantic clustering, ORB/RANSAC image alignment and zero-shot segmentation with SAM.",
      "ru": "Работала с классификацией, семантической кластеризацией на CLIP и DBSCAN, совмещением изображений через ORB/RANSAC и zero-shot-сегментацией с SAM."
    },
    "tags": [
      "PyTorch",
      "OpenCV",
      "CLIP",
      "SAM"
    ]
  }
];

export const githubStats = {
  "checked": "2026-11-28",
  "publicRepos": 35,
  "sourceRepos": 32,
  "followers": 10,
  "stars": 3,
  "languages": [
    "Jupyter Notebook",
    "JavaScript",
    "Python"
  ]
};

export const links = {
  "github": "https://github.com/Chehmet",
  "linkedin": "https://www.linkedin.com/in/chulpan-valiullina-071aa3300/",
  "scholar": "https://scholar.google.com/citations?user=DrgQHDQAAAAJ&hl=en",
  "chapter": "https://link.springer.com/chapter/10.1007/978-3-032-23286-1_7"
};

export const profile = {
  "email": "chulpanvaliullina@bk.ru",
  "telegram": "https://t.me/Chehmet",
  "phone": "+79178907008",
  "phoneLabel": "+7 917 890-70-08",
  "vk": "",
  "languages": [
    {
      "en": "Russian",
      "ru": "Русский"
    },
    {
      "en": "English",
      "ru": "Английский"
    },
    {
      "en": "Tatar",
      "ru": "Татарский"
    },
    {
      "en": "Turkish",
      "ru": "Турецкий"
    }
  ]
};

export const projects = [
  {
    "id": "flights",
    "visual": "flights",
    "category": [
      "analytics",
      "engineering"
    ],
    "name": {
      "en": "Flight cancellation analytics",
      "ru": "Аналитика отмен авиарейсов"
    },
    "type": {
      "en": "Team university project",
      "ru": "Командный учебный проект"
    },
    "summary": {
      "en": "Interactive dashboards for exploring when flights were cancelled and why.",
      "ru": "Интерактивные дашборды для анализа причин и времени отмен авиарейсов."
    },
    "detail": {
      "en": "I wrote HiveQL queries, prepared dashboard data and selected time and cancellation-reason breakdowns. The team built the wider ingestion and storage pipeline and used Spark ML for delay prediction.",
      "ru": "Я писала запросы в HiveQL, готовила данные для дашбордов и выбирала срезы по времени и причинам отмен. Команда собрала пайплайн загрузки и хранения данных и использовала Spark ML для прогноза задержек."
    },
    "tools": [
      "HiveQL",
      "Spark ML",
      "Dashboards"
    ],
    "url": "https://github.com/Chehmet/FlightCancellationPrediction"
  },
  {
    "id": "payments",
    "visual": "experiment",
    "category": [
      "analytics"
    ],
    "name": {
      "en": "Payment form A/B study",
      "ru": "A/B-тест формы оплаты"
    },
    "type": {
      "en": "Recruitment case study",
      "ru": "Кейс отбора"
    },
    "summary": {
      "en": "Estimated the conversion lift of a new utility payment form using one outcome per customer.",
      "ru": "Оценила эффект новой формы оплаты ЖКХ. Единицей анализа был клиент, а результатом — хотя бы одна успешная оплата."
    },
    "detail": {
      "en": "Conversion was 65.65% (493/751) in A and 80.40% (603/750) in B, a 14.75 percentage-point difference (95% CI +10.29 to +19.14 pp). I recommended a phased rollout with monitoring for refunds, duplicate charges and support requests, and flagged missing exposure logs.",
      "ru": "Конверсия составила 65,65% (493/751) в A и 80,40% (603/750) в B. Разница — +14,75 п. п. (95% ДИ от +10,29 до +19,14 п. п.). Я предложила поэтапный запуск с контролем возвратов, двойных списаний и обращений в поддержку и отметила отсутствие журнала показа вариантов."
    },
    "tools": [
      "A/B testing",
      "Statistics",
      "Product metrics"
    ]
  },
  {
    "id": "rag",
    "visual": "rag",
    "category": [
      "engineering"
    ],
    "name": {
      "en": "Quran Chat Assistant",
      "ru": "Quran Chat Assistant"
    },
    "type": {
      "en": "Open-source project",
      "ru": "Проект с открытым кодом"
    },
    "summary": {
      "en": "A retrieval-augmented assistant that grounds answers in passages retrieved from an embedding index.",
      "ru": "RAG-ассистент, который ищет фрагменты в индексе эмбеддингов и использует их в ответах."
    },
    "detail": {
      "en": "Haystack and FAISS retrieve passages before generation. The design makes it possible to examine retrieval relevance and whether the answer is supported by the retrieved context as separate checks.",
      "ru": "Поиск в Haystack и FAISS подбирает фрагменты до генерации. Это позволяет отдельно оценивать релевантность найденного контекста и то, насколько ответ на него опирается."
    },
    "tools": [
      "Python",
      "Haystack",
      "FAISS",
      "FastAPI"
    ],
    "url": "https://github.com/Chehmet/Quran_chat_assistant"
  },
  {
    "id": "language",
    "visual": "research",
    "category": [
      "research",
      "analytics"
    ],
    "name": {
      "en": "Measuring linguistic creativity",
      "ru": "Как измерить креативность текста"
    },
    "type": {
      "en": "Springer · AINA 2026",
      "ru": "Springer · AINA 2026"
    },
    "summary": {
      "en": "An NLP framework for comparing eight cognitive-linguistic markers in human and LLM-generated text.",
      "ru": "Подход на базе NLP для сравнения восьми когнитивно-лингвистических маркеров в текстах людей и языковых моделей."
    },
    "detail": {
      "en": "We measured markers such as semantic diversity, metaphoricity and affective valence across several text genres. The published chapter explains the methods and differences observed in the corpus.",
      "ru": "Мы измеряли, например, семантическое разнообразие, метафоричность и эмоциональную окраску в текстах разных жанров. Методы и различия в корпусе описаны в опубликованной главе."
    },
    "tools": [
      "NLP",
      "Statistical analysis",
      "Python"
    ],
    "url": "https://link.springer.com/chapter/10.1007/978-3-032-23286-1_7",
    "source": "Springer"
  },
  {
    "id": "feedback",
    "visual": "feedback",
    "category": [
      "engineering",
      "analytics"
    ],
    "name": {
      "en": "ScoreWorker",
      "ru": "ScoreWorker"
    },
    "type": {
      "en": "ML application",
      "ru": "ML-приложение"
    },
    "summary": {
      "en": "A web app that identifies mentions of 11 soft skills in employee feedback.",
      "ru": "Веб-приложение для поиска упоминаний 11 гибких навыков в отзывах сотрудников."
    },
    "detail": {
      "en": "The ML component classifies mentions of soft skills and helps organise feedback into a summary for review.",
      "ru": "ML-компонент классифицирует упоминания навыков и помогает собрать сводку для дальнейшего разбора."
    },
    "tools": [
      "Django",
      "Transformers",
      "Llama"
    ],
    "url": "https://github.com/Chehmet/ML_Feedback_Analyzer"
  },
  {
    "id": "alumni",
    "visual": "alumni",
    "category": [
      "engineering"
    ],
    "name": {
      "en": "Innopolis Alumni Portal",
      "ru": "Портал выпускников Иннополиса"
    },
    "type": {
      "en": "Team capstone · 2024",
      "ru": "Командный капстоун · 2024"
    },
    "summary": {
      "en": "Worked as an ML engineer on a university alumni portal featuring an AI chat interface.",
      "ru": "Работала ML-инженером в команде портала выпускников с AI-чатом."
    },
    "detail": {
      "en": "The team’s capstone report describes the Django architecture, project roles and initial work on the AI chat.",
      "ru": "В отчёте команды описаны архитектура на Django, роли участников и первые наработки по AI-чату."
    },
    "tools": [
      "Python",
      "Django",
      "AI chat"
    ],
    "url": "https://capstone.innopolis.university/docs/2024/alumni/week2/",
    "source": {
      "en": "University report",
      "ru": "Отчёт университета"
    }
  },
  {
    "id": "outpainting",
    "category": [
      "engineering"
    ],
    "name": {
      "en": "Image outpainting and inpainting",
      "ru": "Расширение и восстановление изображений"
    },
    "type": {
      "en": "Computer vision project",
      "ru": "Проект по компьютерному зрению"
    },
    "summary": {
      "en": "Built a diffusion pipeline to extend images and reconstruct masked areas.",
      "ru": "Собрала диффузионный пайплайн для расширения изображений и восстановления областей под маской."
    },
    "detail": {
      "en": "Worked with Diffusers, Stable Diffusion and ControlNet. The public repository contains project materials.",
      "ru": "Работала с Diffusers, Stable Diffusion и ControlNet. Материалы проекта доступны в репозитории."
    },
    "tools": [
      "PyTorch",
      "Diffusers",
      "ControlNet"
    ],
    "url": "https://github.com/Chehmet/CV_outpainting"
  },
  {
    "id": "hiring-data",
    "category": [
      "analytics"
    ],
    "name": {
      "en": "Visualising HH.ru data",
      "ru": "Визуализация данных HH.ru"
    },
    "type": {
      "en": "Data notebook",
      "ru": "Аналитический ноутбук"
    },
    "summary": {
      "en": "A public notebook with exploratory charts for HH.ru data.",
      "ru": "Открытый ноутбук с визуальным разбором данных HH.ru."
    },
    "detail": {
      "en": "The repository includes the notebook and visual outputs for inspection.",
      "ru": "В репозитории можно посмотреть ноутбук и ход анализа."
    },
    "tools": [
      "Jupyter",
      "Data visualisation"
    ],
    "url": "https://github.com/Chehmet/Visulization_HH.ru"
  }
];

export const publication = {
  "id": "cognitive-linguistic-markers",
  "status": "published",
  "year": "2026",
  "enTitle": "A Quantitative Framework for Profiling Cognitive-Linguistic Markers Across Text Genres",
  "ruTitle": "Количественная оценка когнитивно-лингвистических маркеров в текстах разных жанров",
  "enSummary": "We measured eight markers of linguistic creativity to compare styles across human-written and LLM-generated texts.",
  "ruSummary": "Мы измерили восемь маркеров языковой креативности, чтобы сравнить стили текстов людей и языковых моделей.",
  "authors": "Chulpan Valiullina, Marko Pezer, Manuel Mazzara",
  "venue": "Springer · AINA 2026 · pp. 75–86",
  "url": "https://link.springer.com/chapter/10.1007/978-3-032-23286-1_7",
  "doi": "10.1007/978-3-032-23286-1_7"
};

export const skills = [
  {
    "name": {
      "en": "ML & NLP",
      "ru": "ML и NLP"
    },
    "summary": "Python · PyTorch · RAG · LLM evaluation",
    "detail": {
      "en": "Transformers, SentenceTransformers, Haystack, FAISS, Scikit-learn, TensorFlow, Stable Diffusion and Diffusers.",
      "ru": "Transformers, SentenceTransformers, Haystack, FAISS, Scikit-learn, TensorFlow, Stable Diffusion и Diffusers."
    }
  },
  {
    "name": {
      "en": "Backend & data",
      "ru": "Backend и данные"
    },
    "summary": "SQL · FastAPI · Django · Spark",
    "detail": {
      "en": "REST API, Flask, PostgreSQL, HiveQL, Airflow, Hadoop (HDFS, Sqoop), Docker, Git and CI/CD.",
      "ru": "REST API, Flask, PostgreSQL, HiveQL, Airflow, Hadoop (HDFS, Sqoop), Docker, Git и CI/CD."
    }
  },
  {
    "name": {
      "en": "Analytics & statistics",
      "ru": "Аналитика и статистика"
    },
    "summary": {
      "en": "A/B tests · confidence intervals · BI",
      "ru": "A/B-тесты · доверительные интервалы · BI"
    },
    "detail": {
      "en": "Product metrics, data quality checks, pandas, NumPy, Jupyter, DataLens and university coursework in convex optimisation.",
      "ru": "Продуктовые метрики, проверки качества данных, pandas, NumPy, Jupyter, DataLens и университетский курс по выпуклой оптимизации."
    }
  },
  {
    "name": {
      "en": "Computer vision",
      "ru": "Компьютерное зрение"
    },
    "summary": "OpenCV · YOLO · CLIP · SAM",
    "detail": {
      "en": "Classification, segmentation, semantic clustering, ORB/RANSAC, Albumentations and image generation.",
      "ru": "Классификация, сегментация, семантическая кластеризация, ORB/RANSAC, Albumentations и генерация изображений."
    }
  }
];

export const studcampCertificates = [
  {
    "image": "cert-studcamp-itmo.webp",
    "school": {
      "en": "ITMO University",
      "ru": "Университет ИТМО"
    },
    "name": {
      "en": "Data Management",
      "ru": "Управление данными"
    },
    "number": "2025-03002-12",
    "verify": "https://education.yandex.ru/profile/docs?id=82a9311a-f6b0-4c91-8dfd-40894f115078"
  },
  {
    "image": "cert-studcamp-nsu.webp",
    "school": {
      "en": "Novosibirsk State University",
      "ru": "Новосибирский государственный университет"
    },
    "name": {
      "en": "Natural Language Processing",
      "ru": "Обработка естественного языка"
    },
    "number": "2025-03008-11",
    "verify": "https://education.yandex.ru/profile/docs?id=7e449b78-5d35-40db-8eba-07db5f3b3caa"
  },
  {
    "image": "cert-studcamp-mipt.webp",
    "school": {
      "en": "Moscow Institute of Physics and Technology",
      "ru": "Московский физико-технический институт"
    },
    "name": {
      "en": "Generative AI & Robots",
      "ru": "Генеративный ИИ и роботы"
    },
    "number": "2025-03001-007",
    "verify": "https://education.yandex.ru/profile/docs?id=57c5a32a-9cd4-474f-b5a5-4eb9ec200122"
  }
];
