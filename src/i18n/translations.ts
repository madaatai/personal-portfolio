export type Lang = 'en' | 'ru' | 'kk';

export interface Translation {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    interests: string;
    goals: string;
    contact: string;
  };
  hero: {
    greeting: string;
    subtitle: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
  };
  about: {
    label: string;
    title: string;
    bio: string;
    bioExtra: string;
    educationLabel: string;
    timeline: {
      title: string;
      period: string;
      description: string;
    }[];
    factsTitle: string;
    facts: { label: string; value: string }[];
  };
  skills: {
    label: string;
    title: string;
    subtitle: string;
    categories: { title: string; description: string; items: string[] }[];
    note: string;
  };
  projects: {
    label: string;
    title: string;
    subtitle: string;
    placeholderNote: string;
    projects: {
      title: string;
      description: string;
      techLabel: string;
      tech: string[];
      status: string;
    }[];
  };
  interests: {
    label: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
  };
  goals: {
    label: string;
    title: string;
    subtitle: string;
    goals: { title: string; description: string }[];
  };
  contact: {
    label: string;
    title: string;
    subtitle: string;
    formBadge: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    errors: { name: string; email: string; message: string };
    noteLabel: string;
    note: string;
    privacy: string;
  };
  meta: { title: string; description: string };
  footer: {
    tagline: string;
    navigate: string;
    backToTop: string;
    builtWith: string;
    rights: string;
  };
}

export const translations: Record<Lang, Translation> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      interests: 'Interests',
      goals: 'Goals',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm Madina.",
      subtitle: 'Information Systems Student | Future IT Professional',
      intro:
        'I am a third-year Information Systems student at KBTU, exploring how technology, data and thoughtful design can solve real problems.',
      primaryCta: 'Explore My Work',
      secondaryCta: 'Get in Touch',
      scrollHint: 'Scroll to explore',
    },
    about: {
      label: '01 — About Me',
      title: 'A student learning by doing.',
      bio: "I study Information Systems at the Kazakhstan-British Technical University (KBTU) and I am currently in my third year. What draws me to the field is understanding how technology, business processes and software solutions work together: how a system is designed, how data flows through it and how it supports the people who use it.",
      bioExtra:
        'I enjoy the moments when a difficult concept finally clicks, and I like turning what I learn into small practical exercises outside the classroom.',
      educationLabel: 'Education',
      timeline: [
        {
          title: 'Kazakhstan-British Technical University (KBTU)',
          period: 'Third year — present',
          description:
            'Bachelor studies in Information Systems. Coursework covers software engineering, databases, system analysis, cybersecurity fundamentals and programming.',
        },
        {
          title: "Information Systems — Bachelor's programme",
          period: 'Years 1–3',
          description:
            'Building a foundation in programming, data management and systems thinking, with a growing interest in how reliable software is designed and delivered.',
        },
      ],
      factsTitle: 'At a glance',
      facts: [
        { label: 'University', value: 'KBTU' },
        { label: 'Major', value: 'Information Systems' },
        { label: 'Year', value: 'Third year' },
        { label: 'Focus', value: 'Learning & practice' },
      ],
    },
    skills: {
      label: '02 — Skills & Learning',
      title: "Areas I'm studying.",
      subtitle:
        'These are subjects and areas I am studying and developing through my coursework and self-learning — a snapshot of where I am, not a list of professional credentials.',
      categories: [
        {
          title: 'Information Systems',
          description:
            'Understanding how organizations and technology fit together.',
          items: ['Systems Analysis', 'Requirements Engineering', 'Business Processes'],
        },
        {
          title: 'Software Development',
          description:
            'Building software and learning core development practices.',
          items: ['Python', 'Java', 'Web Development', 'Software Engineering'],
        },
        {
          title: 'Technology and Security',
          description:
            'How systems are stored, run and protected.',
          items: ['Cybersecurity Fundamentals', 'Database Fundamentals', 'Operating Systems'],
        },
      ],
      note: 'Learning in progress — updated as my studies continue.',
    },
    projects: {
      label: '03 — Projects',
      title: 'Learning by building.',
      subtitle:
        'A few projects from my university studies — each one a chance to practice what I learn. Links will be added as the projects progress.',
      placeholderNote:
        'Project links and some details will be added as the projects progress — everything is editable.',
      projects: [
        {
          title: 'CRM/ERP System for a Phone Accessories Store',
          description:
            'A team university project focused on improving sales, inventory management and business processes for a phone accessories store. My role covers system analysis and requirements: analyzing business needs and defining system requirements.',
          techLabel: 'Technologies',
          tech: ['Add technology'],
          status: 'University project',
        },
        {
          title: 'Smart Campus',
          description:
            'An academic application developed using Appsmith. The project focused on campus resource booking, booking validation and functional testing.',
          techLabel: 'Technologies',
          tech: ['Appsmith'],
          status: 'Academic project',
        },
        {
          title: 'Student Task Tracker',
          description:
            'A web application for organizing university assignments and deadlines, developed using HTML, CSS and JavaScript.',
          techLabel: 'Technologies',
          tech: ['HTML', 'CSS', 'JavaScript'],
          status: 'Web application',
        },
      ],
    },
    interests: {
      label: '04 — Interests & Activities',
      title: 'Beyond the coursework.',
      subtitle:
        'A few things that keep me curious and moving outside of my studies.',
      items: [
        {
          title: 'Volleyball',
          description:
            'My go-to way to stay active, unwind and enjoy team play.',
        },
        {
          title: 'Information technology',
          description:
            'Following how systems, tools and new technologies develop — and trying things out along the way.',
        },
        {
          title: 'Business and entrepreneurship',
          description:
            'Learning how ideas turn into products and how businesses are built and run.',
        },
        {
          title: 'Cybersecurity',
          description:
            'Exploring how systems are protected and how safe practices take shape.',
        },
        {
          title: 'Personal and professional development',
          description:
            'Reading, practicing skills and looking for ways to grow — a little at a time.',
        },
      ],
    },
    goals: {
      label: '05 — Future Goals',
      title: 'Where I am heading.',
      subtitle:
        'My goals for the coming years, stated simply and honestly.',
      goals: [
        {
          title: 'Develop my knowledge of information systems',
          description:
            'Keep building a solid understanding of how information systems are designed and how they support organizations.',
        },
        {
          title: 'Understand how IT companies operate',
          description:
            'Learn more about how IT companies work day to day — their teams, processes and products.',
        },
        {
          title: 'Improve my technical and business skills',
          description:
            'Grow both sides: hands-on technical abilities and an understanding of business needs.',
        },
        {
          title: 'Explore entrepreneurship in technology',
          description:
            'Learn how technology products are created and what it takes to build something of my own one day.',
        },
      ],
    },
    contact: {
      label: '06 — Contact',
      title: "Let's connect.",
      subtitle:
        'Have a question or just want to say hello? The form below is a demonstration — nothing you type is sent or stored anywhere.',
      formBadge: 'Demonstration form — no data is sent or stored',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here',
      submitLabel: 'Send message',
      successMessage:
        'Thank you! This is a demonstration, so your message was not actually sent.',
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        message: 'Please write a message (at least 10 characters).',
      },
      noteLabel: 'A note on privacy',
      note: 'This website does not collect, send or store any personal information. The contact form is a demonstration only: nothing you type is transmitted or saved. If we ever add real contact details, they will be shared voluntarily and only with consent.',
      privacy: 'Privacy note: no data is collected, sent or stored — the form is a demo.',
    },
    meta: {
      title: 'Madina Ataibekova — Information Systems Student | KBTU',
      description:
        'Portfolio of Madina Ataibekova — third-year Information Systems student at KBTU. Projects, skills, goals and contact. Available in English, Russian and Kazakh.',
    },
    footer: {
      tagline: 'Information Systems student at KBTU, learning one project at a time.',
      navigate: 'Navigate',
      backToTop: 'Back to top',
      builtWith: 'Designed and built with care.',
      rights: 'All rights reserved.',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'Обо мне',
      skills: 'Навыки',
      projects: 'Проекты',
      interests: 'Интересы',
      goals: 'Цели',
      contact: 'Контакты',
    },
    hero: {
      greeting: 'Привет, я Мадина.',
      subtitle: 'Студентка информационных систем | Будущий IT-специалист',
      intro:
        'Я студентка третьего курса специальности «Информационные системы» в KBTU. Изучаю, как технологии, данные и продуманный дизайн помогают решать реальные задачи.',
      primaryCta: 'Посмотреть проекты',
      secondaryCta: 'Связаться',
      scrollHint: 'Листайте вниз',
    },
    about: {
      label: '01 — Обо мне',
      title: 'Учусь через практику.',
      bio: 'Я учусь по специальности «Информационные системы» в Казахстанско-Британском техническом университете (KBTU), сейчас на третьем курсе. Меня привлекает возможность понять, как технологии, бизнес-процессы и программные решения работают вместе: как проектируется система, как через неё проходят данные и как она помогает тем, кто ею пользуется.',
      bioExtra:
        'Мне нравится момент, когда сложная тема наконец становится понятной, и я люблю применять знания в небольших практических задачах вне аудитории.',
      educationLabel: 'Образование',
      timeline: [
        {
          title: 'Казахстанско-Британский технический университет (KBTU)',
          period: 'Третий курс — по настоящее время',
          description:
            'Учебные курсы охватывают программную инженерию, базы данных, системный анализ, основы кибербезопасности и программирование.',
        },
        {
          title: 'Информационные системы — программа бакалавриата',
          period: '1–3 курсы',
          description:
            'Формирую базу в программировании, управлении данными и системном мышлении, с растущим интересом к тому, как создаётся надёжное программное обеспечение.',
        },
      ],
      factsTitle: 'Кратко',
      facts: [
        { label: 'Университет', value: 'KBTU' },
        { label: 'Специальность', value: 'Информационные системы' },
        { label: 'Курс', value: 'Третий курс' },
        { label: 'Фокус', value: 'Учёба и практика' },
      ],
    },
    skills: {
      label: '02 — Навыки и обучение',
      title: 'Направления, которые я изучаю.',
      subtitle:
        'Это предметы и направления, которые я изучаю и развиваю на занятиях и самостоятельно — обзор того, где я сейчас, а не список профессиональных квалификаций.',
      categories: [
        {
          title: 'Информационные системы',
          description:
            'Понимание того, как организации и технологии работают вместе.',
          items: ['Системный анализ', 'Инженерия требований', 'Бизнес-процессы'],
        },
        {
          title: 'Разработка ПО',
          description:
            'Создание программного обеспечения и освоение основных практик разработки.',
          items: ['Python', 'Java', 'Веб-разработка', 'Программная инженерия'],
        },
        {
          title: 'Технологии и безопасность',
          description:
            'Как системы хранятся, работают и защищаются.',
          items: ['Основы кибербезопасности', 'Основы баз данных', 'Операционные системы'],
        },
      ],
      note: 'Учёба продолжается — раздел обновляется по мере обучения.',
    },
    projects: {
      label: '03 — Проекты',
      title: 'Учусь, создавая.',
      subtitle:
        'Несколько проектов из моей учёбы в университете — каждый стал возможностью применить знания на практике. Ссылки будут добавлены по мере продвижения проектов.',
      placeholderNote:
        'Ссылки на проекты и некоторые детали будут добавлены по мере продвижения — всё можно отредактировать.',
      projects: [
        {
          title: 'CRM/ERP-система для магазина аксессуаров для телефонов',
          description:
            'Командный университетский проект, направленный на улучшение продаж, учёта запасов и бизнес-процессов магазина аксессуаров для телефонов. Моя роль — системный анализ и требования: анализ потребностей бизнеса и определение требований к системе.',
          techLabel: 'Технологии',
          tech: ['Добавить технологию'],
          status: 'Университетский проект',
        },
        {
          title: 'Smart Campus («Умный кампус»)',
          description:
            'Учебное приложение, разработанное с использованием Appsmith. Проект был посвящён бронированию ресурсов кампуса, проверке корректности бронирования и функциональному тестированию.',
          techLabel: 'Технологии',
          tech: ['Appsmith'],
          status: 'Учебный проект',
        },
        {
          title: 'Student Task Tracker (трекер задач студента)',
          description:
            'Веб-приложение для организации учебных заданий и сроков, разработанное с использованием HTML, CSS и JavaScript.',
          techLabel: 'Технологии',
          tech: ['HTML', 'CSS', 'JavaScript'],
          status: 'Веб-приложение',
        },
      ],
    },
    interests: {
      label: '04 — Интересы и занятия',
      title: 'Помимо учёбы.',
      subtitle:
        'Немного о том, что держит меня в тонусе и вдохновляет вне учебных занятий.',
      items: [
        {
          title: 'Волейбол',
          description:
            'Мой способ быть в форме, отдохнуть и насладиться командной игрой.',
        },
        {
          title: 'Информационные технологии',
          description:
            'Слежу за тем, как развиваются системы, инструменты и новые технологии, и пробую что-то самостоятельно.',
        },
        {
          title: 'Бизнес и предпринимательство',
          description:
            'Изучаю, как идеи превращаются в продукты и как создаются и ведутся бизнесы.',
        },
        {
          title: 'Кибербезопасность',
          description:
            'Изучаю, как защищаются системы и формируются безопасные практики.',
        },
        {
          title: 'Личное и профессиональное развитие',
          description:
            'Читаю, практикую навыки и ищу способы расти — понемногу, но постоянно.',
        },
      ],
    },
    goals: {
      label: '05 — Цели на будущее',
      title: 'К чему я стремлюсь.',
      subtitle: 'Мои цели на ближайшие годы — честно и без преувеличений.',
      goals: [
        {
          title: 'Развивать знания в информационных системах',
          description:
            'Продолжать формировать глубокое понимание того, как проектируются информационные системы и как они поддерживают работу организаций.',
        },
        {
          title: 'Понимать, как устроены IT-компании',
          description:
            'Узнать больше о том, как IT-компании работают день за днём — их команды, процессы и продукты.',
        },
        {
          title: 'Развивать технические и бизнес-навыки',
          description:
            'Расти с обеих сторон: практические технические навыки и понимание потребностей бизнеса.',
        },
        {
          title: 'Изучать предпринимательство в технологиях',
          description:
            'Разбираться, как создаются технологические продукты и что нужно, чтобы однажды создать что-то своё.',
        },
      ],
    },
    contact: {
      label: '06 — Контакты',
      title: 'Будем на связи.',
      subtitle:
        'Есть вопрос или хотите просто поздороваться? Форма ниже — демонстрация: ничего из введённого не отправляется и не сохраняется.',
      formBadge: 'Демонстрационная форма — данные не отправляются и не сохраняются',
      nameLabel: 'Имя',
      namePlaceholder: 'Ваше имя',
      emailLabel: 'Электронная почта',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Напишите ваше сообщение здесь',
      submitLabel: 'Отправить сообщение',
      successMessage:
        'Спасибо! Это демонстрация, поэтому ваше сообщение в действительности не было отправлено.',
      errors: {
        name: 'Пожалуйста, введите имя (минимум 2 символа).',
        email: 'Пожалуйста, введите корректный адрес электронной почты.',
        message: 'Пожалуйста, напишите сообщение (минимум 10 символов).',
      },
      noteLabel: 'О приватности',
      note: 'Этот сайт не собирает, не отправляет и не хранит личные данные. Контактная форма — только демонстрация: введённый текст никуда не передаётся и не сохраняется. Если когда-нибудь появятся реальные контактные данные, они будут опубликованы добровольно и только с согласия.',
      privacy: 'О приватности: данные не собираются, не отправляются и не хранятся — форма демонстрационная.',
    },
    meta: {
      title: 'Мадина Атаибекова — студентка информационных систем | KBTU',
      description:
        'Портфолио Мадины Атаибековой — студентки третьего курса специальности «Информационные системы» в KBTU. Проекты, навыки, цели и контакты. Доступно на русском, казахском и английском языках.',
    },
    footer: {
      tagline: 'Студентка информационных систем в KBTU. Учусь шаг за шагом — проект за проектом.',
      navigate: 'Навигация',
      backToTop: 'Наверх',
      builtWith: 'Спроектировано и создано с заботой.',
      rights: 'Все права защищены.',
    },
  },
  kk: {
    nav: {
      home: 'Басты бет',
      about: 'Мен туралы',
      skills: 'Дағдылар',
      projects: 'Жобалар',
      interests: 'Қызығушылықтар',
      goals: 'Мақсаттар',
      contact: 'Байланыс',
    },
    hero: {
      greeting: 'Сәлеметсіз бе, мен — Мадина.',
      subtitle: 'Ақпараттық жүйелер мамандығының студенті | Болашақ IT-маман',
      intro:
        'Мен Қазақстан-Британ техникалық университетінде (KBTU) «Ақпараттық жүйелер» мамандығының үшінші курсында оқимын. Технология, деректер және ойластырылған дизайн нақты мәселелерді шешуде қалай көмектесетінін зерттеймін.',
      primaryCta: 'Жобаларымды көру',
      secondaryCta: 'Хабарласу',
      scrollHint: 'Төмен айналдырыңыз',
    },
    about: {
      label: '01 — Мен туралы',
      title: 'Тәжірибе арқылы үйренемін.',
      bio: 'Мен Қазақстан-Британ техникалық университетінде (KBTU) «Ақпараттық жүйелер» мамандығы бойынша оқимын, қазір үшінші курстамын. Мені бұл салада технология, бизнес-үрдістер және бағдарламалық шешімдер қалай үйлесімді жұмыс істейтінін түсіну қызықтырады: жүйе қалай жобаланады, деректер ол арқылы қалай өтеді және ол пайдаланушыларға қалай көмектесетіні.',
      bioExtra:
        'Күрделі тақырып ақыры түсінікті болған сәтті жақсы көремін әрі білгенімді сабақтан тыс шағын тәжірибелік тапсырмаларда қолданып көремін.',
      educationLabel: 'Білім',
      timeline: [
        {
          title: 'Қазақстан-Британ техникалық университеті (KBTU)',
          period: 'Үшінші курс — қазіргі уақытқа дейін',
          description:
            '«Ақпараттық жүйелер» мамандығы бойынша бакалавриат. Оқу курстары бағдарламалық инженерияны, деректер қорларын, жүйелік талдауды, киберқауіпсіздік негіздері мен бағдарламалауды қамтиды.',
        },
        {
          title: 'Ақпараттық жүйелер — бакалавриат бағдарламасы',
          period: '1–3 курстар',
          description:
            'Бағдарламалау, деректерді басқару және жүйелік ойлау бойынша негіз қалыптастырамын, сенімді бағдарламалық қамтамасыз етудің жасалуына қызығушылығым артып келеді.',
        },
      ],
      factsTitle: 'Қысқаша',
      facts: [
        { label: 'Университет', value: 'KBTU' },
        { label: 'Мамандық', value: 'Ақпараттық жүйелер' },
        { label: 'Курс', value: 'Үшінші курс' },
        { label: 'Бағыт', value: 'Оқу және тәжірибе' },
      ],
    },
    skills: {
      label: '02 — Дағдылар және оқу',
      title: 'Оқитын бағыттарым.',
      subtitle:
        'Бұлар — оқуым барысында және өз бетіммен зерттеп жатқан пәндер мен бағыттар: қазір қай деңгейде тұрғанымның шолуы, кәсіби біліктіліктер тізімі емес.',
      categories: [
        {
          title: 'Ақпараттық жүйелер',
          description:
            'Ұйымдар мен технологиялардың қалай үйлесетінін түсіну.',
          items: ['Жүйелік талдау', 'Талаптар инженериясы', 'Бизнес-үрдістер'],
        },
        {
          title: 'Бағдарламалық жасақтаманы әзірлеу',
          description:
            'Бағдарламалық қамтамасыз етуді жасау және әзірлеудің негізгі тәжірибелерін меңгеру.',
          items: ['Python', 'Java', 'Веб-әзірлеу', 'Бағдарламалық инженерия'],
        },
        {
          title: 'Технологиялар және қауіпсіздік',
          description:
            'Жүйелер қалай сақталады, жұмыс істейді және қорғалады.',
          items: ['Киберқауіпсіздік негіздері', 'Деректер қорларының негіздері', 'Операциялық жүйелер'],
        },
      ],
      note: 'Оқу жалғасуда — бөлім оқу барысында жаңартылып отырады.',
    },
    projects: {
      label: '03 — Жобалар',
      title: 'Жобалар жасау арқылы үйренемін.',
      subtitle:
        'Университеттегі оқуымдағы бірнеше жоба — әрқайсысы білгенімді тәжірибеде қолдануға мүмкіндік болды. Сілтемелер жоба барысында қосылады.',
      placeholderNote:
        'Жоба сілтемелері мен кейбір деректер барысында қосылады — бәрін өңдеуге болады.',
      projects: [
        {
          title: 'Телефон аксессуарлары дүкеніне CRM/ERP жүйесі',
          description:
            'Телефон аксессуарлары дүкенінің сатылымын, қоймалық есебі мен бизнес-үрдістерін жақсартуға бағытталған топтық университеттік жоба. Менің рөлім — жүйелік талдау және талаптар: бизнес қажеттіліктерін талдау және жүйеге талаптар анықтау.',
          techLabel: 'Технологиялар',
          tech: ['Технология қосу'],
          status: 'Университеттік жоба',
        },
        {
          title: 'Smart Campus («Ақылды кампус»)',
          description:
            'Appsmith құралымен әзірленген оқу қосымшасы. Жоба кампус ресурстарын брондау, брондаудың дұрыстығын тексеру және функционалдық тестілеуге бағытталған.',
          techLabel: 'Технологиялар',
          tech: ['Appsmith'],
          status: 'Оқу жобасы',
        },
        {
          title: 'Student Task Tracker (студент тапсырмаларын бақылау)',
          description:
            'Университет тапсырмалары мен мерзімдерін ретке келтіруге арналған веб-қосымша, HTML, CSS және JavaScript арқылы әзірленген.',
          techLabel: 'Технологиялар',
          tech: ['HTML', 'CSS', 'JavaScript'],
          status: 'Веб-қосымша',
        },
      ],
    },
    interests: {
      label: '04 — Қызығушылықтар және іс-әрекеттер',
      title: 'Оқудан тыс.',
      subtitle:
        'Оқуымнан тыс жігерім мен қызығушылығымды сақтап келетін нәрселер.',
      items: [
        {
          title: 'Волейбол',
          description:
            'Белсенді қалпыма келіп, демалып, командада ойнаудан ләззат алатын сүйікті ісім.',
        },
        {
          title: 'Ақпараттық технологиялар',
          description:
            'Жүйелер, құралдар және жаңа технологиялардың қалай дамитынын бақылап, өзім де байқап көремін.',
        },
        {
          title: 'Бизнес және кәсіпкерлік',
          description:
            'Идеялардың өнімге айналуын және бизнес қалай құрылып, жүргізілетінін зерттеймін.',
        },
        {
          title: 'Киберқауіпсіздік',
          description:
            'Жүйелер қалай қорғалатынын және қауіпсіз тәжірибелердің қалай қалыптасатынын зерттеймін.',
        },
        {
          title: 'Жеке және кәсіби даму',
          description:
            'Оқимын, дағдыларымды жаттықтырамын және өсу жолдарын іздестіремін — шағын қадамдармен.',
        },
      ],
    },
    goals: {
      label: '05 — Болашақ мақсаттар',
      title: 'Алдағы жолым.',
      subtitle: 'Алдағы жылдарға арналған мақсаттарым — адал әрі шынайы тұжырыммен.',
      goals: [
        {
          title: 'Ақпараттық жүйелер бойынша білімімді дамыту',
          description:
            'Ақпараттық жүйелердің қалай жобаланатынын және ұйымдардың жұмысын қалай қолдайтынын терең түсінуді жалғастыру.',
        },
        {
          title: 'IT-компаниялардың жұмысын түсіну',
          description:
            'IT-компаниялардың күнделікті қалай жұмыс істейтінін — командаларын, процестері мен өнімдерін көбірек білу.',
        },
        {
          title: 'Техникалық және бизнес дағдыларымды жетілдіру',
          description:
            'Екі жақты да өсу: тәжірибелік техникалық дағдылар мен бизнес қажеттіліктерін түсіну.',
        },
        {
          title: 'Технологиялардағы кәсіпкерлікті зерттеу',
          description:
            'Технологиялық өнімдер қалай жасалатынын және бір күні өзімдікімді жасауға не керектігін білу.',
        },
      ],
    },
    contact: {
      label: '06 — Байланыс',
      title: 'Байланыста болайық.',
      subtitle:
        'Сұрағыңыз ба, әлде тілек алмасқыңыз ба? Төмендегі форма — көрсетілім: енгізілген ештеңе жіберілмейді де сақталмайды да.',
      formBadge: 'Көрсетілім форма — деректер жіберілмейді және сақталмайды',
      nameLabel: 'Аты',
      namePlaceholder: 'Атыңыз',
      emailLabel: 'Электрондық пошта',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Хабарлама',
      messagePlaceholder: 'Хабарламаңызды осында жазыңыз',
      submitLabel: 'Хабарлама жіберу',
      successMessage:
        'Рахмет! Бұл — көрсетілім, сондықтан хабарламаңыз шынымен жіберілген жоқ.',
      errors: {
        name: 'Атыңызды енгізіңіз (кемінде 2 таңба).',
        email: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
        message: 'Хабарлама жазыңыз (кемінде 10 таңба).',
      },
      noteLabel: 'Құпиялылық туралы',
      note: 'Бұл сайт жеке деректерді жинамайды, жібермейді де сақтамайды. Байланыс формасы — тек көрсетілім: енгізілген мәтін еш жерге жіберілмейді және сақталмайды. Болашақта нақты байланыс деректері пайда болса, олар еркін түрде және тек келісіммен жарияланады.',
      privacy: 'Құпиялылық туралы: деректер жиналмайды, жіберілмейді және сақталмайды — форма көрсетілім.',
    },
    meta: {
      title: 'Мадина Атаибекова — ақпараттық жүйелер студенті | KBTU',
      description:
        'Мадина Атаибекованың портфолиосы — KBTU-дағы «Ақпараттық жүйелер» мамандығының үшінші курс студенті. Жобалар, дағдылар, мақсаттар мен байланыс. Қазақ, орыс және ағылшын тілдерінде қолжетімді.',
    },
    footer: {
      tagline: 'KBTU-дағы ақпараттық жүйелер студентімін. Жобадан жобаға үйреніп келемін.',
      navigate: 'Бөлімдер',
      backToTop: 'Жоғары қайту',
      builtWith: 'Ықыласпен жобаланып, жасалды.',
      rights: 'Барлық құқықтар қорғалған.',
    },
  },
};

export const languages: { code: Lang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'kk', label: 'Қазақша', short: 'KZ' },
];
