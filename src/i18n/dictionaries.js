import { defaultLocale } from "./config";

const tg = {
    meta: {
        title: "Mehriddin Saidov — Фронтенд-барномасоз (React, Next.js, Tailwind)",
        description:
            "Портфолиои Mehriddin Saidov — фронтенд-барномасоз, ки бо React, Next.js ва Tailwind CSS веб-барномаҳои муосир месозад. Лоиҳаҳоро бинед ва барои ҳамкорӣ тамос гиред.",
        ogTitle: "Mehriddin Saidov — Портфолиои фронтенд-барномасоз",
        ogDescription: "Лоиҳаҳои Mehriddin Saidov бо React, Next.js ва Tailwind. Интерфейсҳои муосир ва эҷодӣ.",
        keywords: ["Меҳриддин Саидов", "Фронтенд-барномасоз", "Веб-барномасоз", "Душанбе", "Тоҷикистон"],
    },
    nav: {
        home: "Асосӣ",
        about: "Дар бораи ман",
        projects: "Лоиҳаҳо",
        contact: "Тамос",
        openMenu: "Кушодани меню",
        closeMenu: "Пӯшидани меню",
        language: "Забон",
        backToTop: "Ба боло",
    },
    header: {
        greetingBefore: "Салом, ман ",
        role: "Фронтенд-барномасоз",
        greetingAfter: " ҳастам",
        subtitle: "Бо истифода аз технологияҳои пешрафта веб-барномаҳои муосир ва мутобиқшаванда месозам",
        projectsButton: "Лоиҳаҳои ман",
        contactButton: "Тамос гирифтан",
        avatarAlt: "Mehriddin Saidov — Фронтенд-барномасоз",
    },
    about: {
        title: "Дар бораи ман",
        journeyTitle: "Роҳи ман дар барномасозӣ",
        paragraph1:
            "Ман фронтенд-барномасоз бо таҷрибаи сохтани веб-барномаҳои муосир ҳастам. Шавқи ман ба сохтани интерфейсҳои корбарии фаҳмо ва ҷолиб маро ба омӯзиши фреймворкҳо ва китобхонаҳои гуногун овард.",
        paragraph2:
            "Ман малакаҳои худро доимо такмил медиҳам ва тамоюлҳои навтарини олами веб-барномасозиро пайгирӣ мекунам, то ҳалли муосир ва самаранок эҷод кунам.",
        skillsTitle: "Малакаҳои ман",
        stackTitle: "Технологияҳо",
    },
    projects: {
        title: "Лоиҳаҳои ман",
        intro: "Инҳо баъзе аз корҳои охирини ман мебошанд. Ҳар як лоиҳа як мушкилоти беназир буд, ки ба рушди ман ҳамчун барномасоз кумак кард.",
        more: "Муфассалтар",
        all: "Дидани ҳамаи лоиҳаҳо",
        featured: {
            badge: "Лоиҳаи асосӣ",
            title: "Game Night",
            description: "Маркази бозиҳо дар браузер: 16 бозӣ, аз шоҳмот ва дурак то билярд ва хоккейи ҳавоӣ. Бо компютер бозӣ кунед ё бозии онлайн созед ва рамзи 4-ҳарфаро ба дӯстон фиристед, бе сервер ва бе сабти ном.",
            stats: [["16", "бозӣ"], ["2–4", "бозингар"], ["0", "сервер"]],
            play: "Бозӣ кардан",
            code: "Коди манбаъ",
            imageAlt: "Саҳифаи асосии Game Night бо кортҳои бозиҳо",
        },
        items: [
            { title: "Мағозаи интернетӣ", description: "Мағозаи интернетии муосир бо тарҳи мутобиқшаванда, филтри молҳо ва сабади харид." },
            { title: "Дашборди таҳлилӣ", description: "Дашборди интерактивӣ бо графикҳо ва диаграммаҳо барои тасвири маълумоти ширкат." },
            { title: "Лендинг барои стартап", description: "Лендинги муосир бо аниматсияҳо ва формаи обуна барои стартапи технологӣ." },
        ],
    },
    contact: {
        title: "Бо ман тамос гиред",
        intro: "Агар савол дошта бошед ё хоҳед ҳамкории эҳтимолиро муҳокима кунед, бемалол бо ман тамос гиред.",
        infoTitle: "Маълумоти тамос",
        phone: "Телефон",
        location: "Ҷойгиршавӣ",
        locationValue: "Душанбе, Тоҷикистон",
        social: "Шабакаҳои иҷтимоӣ",
        formTitle: "Ба ман паём фиристед",
        name: "Ном",
        namePlaceholder: "Номи шумо",
        email: "Email",
        phonePlaceholder: "+992 90 123 45 67",
        message: "Паём",
        messagePlaceholder: "Паёми шумо",
        send: "Фиристодани паём",
        sending: "Фиристода истодааст...",
        success: "Паём бомуваффақият фиристода шуд!",
        errors: {
            rate_limited: "Шумо паёмҳои зиёд фиристодед. Лутфан баъдтар кӯшиш кунед.",
            invalid_phone: "Лутфан рақами телефони дурустро ворид кунед.",
            too_long: "Паём хеле дароз аст.",
            generic: "Паём фиристода нашуд. Лутфан баъдтар кӯшиш кунед.",
        },
    },
    footer: {
        rights: "Ҳамаи ҳуқуқҳо ҳифз шудаанд.",
    },
};

const ru = {
    meta: {
        title: "Mehriddin Saidov — Фронтенд-разработчик (React, Next.js, Tailwind)",
        description:
            "Портфолио Mehriddin Saidov — фронтенд-разработчика, создающего современные веб-приложения на React, Next.js и Tailwind CSS. Смотрите проекты и связывайтесь для сотрудничества.",
        ogTitle: "Mehriddin Saidov — портфолио фронтенд-разработчика",
        ogDescription: "Проекты Mehriddin Saidov на React, Next.js и Tailwind. Современные и креативные интерфейсы.",
        keywords: ["Мехриддин Саидов", "Фронтенд-разработчик", "Веб-разработчик", "Душанбе", "Таджикистан"],
    },
    nav: {
        home: "Главная",
        about: "Обо мне",
        projects: "Проекты",
        contact: "Контакты",
        openMenu: "Открыть меню",
        closeMenu: "Закрыть меню",
        language: "Язык",
        backToTop: "Наверх",
    },
    header: {
        greetingBefore: "Привет, я ",
        role: "Фронтенд-разработчик",
        greetingAfter: "",
        subtitle: "Создаю современные и отзывчивые веб-приложения с помощью передовых технологий",
        projectsButton: "Мои проекты",
        contactButton: "Связаться",
        avatarAlt: "Mehriddin Saidov — Фронтенд-разработчик",
    },
    about: {
        title: "Обо мне",
        journeyTitle: "Мой путь в разработке",
        paragraph1:
            "Я фронтенд-разработчик с опытом создания современных веб-приложений. Моя страсть к созданию интуитивно понятных и привлекательных пользовательских интерфейсов привела меня к изучению различных фреймворков и библиотек.",
        paragraph2:
            "Я постоянно совершенствую свои навыки и слежу за последними тенденциями в мире веб-разработки, чтобы создавать современные и эффективные решения.",
        skillsTitle: "Мои навыки",
        stackTitle: "Технологии",
    },
    projects: {
        title: "Мои проекты",
        intro: "Вот некоторые из моих последних работ. Каждый проект был уникальным вызовом, который помог мне расти как разработчику.",
        more: "Подробнее",
        all: "Смотреть все проекты",
        featured: {
            badge: "Избранный проект",
            title: "Game Night",
            description: "Хаб браузерных игр: 16 игр, от шахмат и дурака до бильярда и аэрохоккея. Играйте с компьютером или создайте онлайн-игру и отправьте друзьям код из 4 букв, без сервера и регистрации.",
            stats: [["16", "игр"], ["2–4", "игрока"], ["0", "серверов"]],
            play: "Играть",
            code: "Исходный код",
            imageAlt: "Главная страница Game Night с карточками игр",
        },
        items: [
            { title: "Интернет-магазин", description: "Современный интернет-магазин с адаптивным дизайном, фильтрацией товаров и корзиной покупок." },
            { title: "Дашборд аналитики", description: "Интерактивный дашборд с графиками и диаграммами для визуализации данных компании." },
            { title: "Лендинг для стартапа", description: "Современный лендинг с анимациями и формой подписки для технологического стартапа." },
        ],
    },
    contact: {
        title: "Связаться со мной",
        intro: "Если у вас есть вопросы или вы хотите обсудить потенциальное сотрудничество, не стесняйтесь связаться со мной.",
        infoTitle: "Контактная информация",
        phone: "Телефон",
        location: "Локация",
        locationValue: "Душанбе, Таджикистан",
        social: "Социальные сети",
        formTitle: "Отправьте мне сообщение",
        name: "Имя",
        namePlaceholder: "Ваше имя",
        email: "Email",
        phonePlaceholder: "+992 90 123 45 67",
        message: "Сообщение",
        messagePlaceholder: "Ваше сообщение",
        send: "Отправить сообщение",
        sending: "Отправка...",
        success: "Сообщение успешно отправлено!",
        errors: {
            rate_limited: "Вы отправили слишком много сообщений. Пожалуйста, попробуйте позже.",
            invalid_phone: "Пожалуйста, введите корректный номер телефона.",
            too_long: "Сообщение слишком длинное.",
            generic: "Не удалось отправить сообщение. Пожалуйста, попробуйте позже.",
        },
    },
    footer: {
        rights: "Все права защищены.",
    },
};

const en = {
    meta: {
        title: "Mehriddin Saidov — Frontend Developer (React, Next.js, Tailwind)",
        description:
            "Portfolio of Mehriddin Saidov — Frontend Developer specializing in React, Next.js, and modern web UI design. Explore my projects and contact me for collaboration.",
        ogTitle: "Mehriddin Saidov — Frontend Developer Portfolio",
        ogDescription: "Explore Mehriddin Saidov’s projects in React, Next.js, and Tailwind. Creative and modern frontend interfaces.",
        keywords: ["Frontend Developer", "Web Developer", "UI/UX", "Dushanbe", "Tajikistan"],
    },
    nav: {
        home: "Home",
        about: "About",
        projects: "Projects",
        contact: "Contact",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        language: "Language",
        backToTop: "Back to top",
    },
    header: {
        greetingBefore: "Hi, I'm a ",
        role: "Frontend Developer",
        greetingAfter: "",
        subtitle: "I build modern, responsive web applications with cutting-edge technologies",
        projectsButton: "My projects",
        contactButton: "Contact me",
        avatarAlt: "Mehriddin Saidov — Frontend Developer",
    },
    about: {
        title: "About me",
        journeyTitle: "My journey in development",
        paragraph1:
            "I'm a frontend developer with experience building modern web applications. My passion for creating intuitive and engaging user interfaces led me to explore a variety of frameworks and libraries.",
        paragraph2:
            "I constantly improve my skills and follow the latest trends in web development to build modern and effective solutions.",
        skillsTitle: "My skills",
        stackTitle: "Tech stack",
    },
    projects: {
        title: "My projects",
        intro: "Here are some of my recent works. Each project was a unique challenge that helped me grow as a developer.",
        more: "Learn more",
        all: "View all projects",
        featured: {
            badge: "Featured project",
            title: "Game Night",
            description: "A browser games hub with 16 games, from chess and durak to pool and air hockey. Play the computer, or start an online game and send friends a 4-letter code, with no server and no sign-up.",
            stats: [["16", "games"], ["2–4", "players"], ["0", "servers"]],
            play: "Play now",
            code: "Source code",
            imageAlt: "Game Night home page with game cards",
        },
        items: [
            { title: "Online store", description: "A modern online store with responsive design, product filtering and a shopping cart." },
            { title: "Analytics dashboard", description: "An interactive dashboard with charts and graphs for visualizing company data." },
            { title: "Startup landing page", description: "A modern landing page with animations and a subscription form for a tech startup." },
        ],
    },
    contact: {
        title: "Get in touch",
        intro: "If you have questions or would like to discuss a potential collaboration, feel free to reach out.",
        infoTitle: "Contact information",
        phone: "Phone",
        location: "Location",
        locationValue: "Dushanbe, Tajikistan",
        social: "Social networks",
        formTitle: "Send me a message",
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        phonePlaceholder: "+992 90 123 45 67",
        message: "Message",
        messagePlaceholder: "Your message",
        send: "Send message",
        sending: "Sending...",
        success: "Message sent successfully!",
        errors: {
            rate_limited: "You've sent too many messages. Please try again later.",
            invalid_phone: "Please enter a valid phone number.",
            too_long: "The message is too long.",
            generic: "The message could not be sent. Please try again later.",
        },
    },
    footer: {
        rights: "All rights reserved.",
    },
};

const dictionaries = { tg, ru, en };

export const getDictionary = (lang) => dictionaries[lang] || dictionaries[defaultLocale];
