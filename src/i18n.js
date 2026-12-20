import { createContext, useContext, useEffect, useState } from 'react';

// ── KALBOS ────────────────────────────────────────────────────────────────────
// Puslapis veikia lietuvių (lt) ir anglų (en) kalbomis.
// Kalba parenkama tokia tvarka:
//   1) adreso parametras ?lang=en / ?lang=lt (pvz. nuorodai LinkedIn profilyje);
//   2) lankytojo anksčiau pasirinkta kalba (localStorage);
//   3) naršyklės kalba: lietuviška – lt, bet kokia kita – en.

export const LANGS = ['lt', 'en'];
const STORAGE_KEY = 'lang';

function initialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch (e) { /* privatus režimas ir pan. – naudojame naršyklės kalbą */ }
  const browser = (navigator.languages?.[0] || navigator.language || 'lt').toLowerCase();
  return browser.startsWith('lt') ? 'lt' : 'en';
}

// ── TEKSTAI ───────────────────────────────────────────────────────────────────

export const STRINGS = {
  lt: {
    pageTitle: 'Rusnė Stankevičiūtė – portfolio',
    langSwitch: 'Kalba',
    menu: 'Meniu',
    nav: { about: 'Apie', projects: 'Projektai', contact: 'Kontaktai' },

    heroSpecs: ['Žaidimų kūrėja', 'Programuotoja'],
    heroDesc: 'Kuriu interaktyvias 2D ir 3D žaidimų patirtis, jungiančias žaidimo mechanikas, aplinkų kūrimą ir vizualinį pasakojimą.',
    ctaWork: 'Žiūrėti darbus',
    ctaContact: 'Susisiekti',

    aboutTitle: 'Apie mane',
    about: [
      'Esu Rusnė Stankevičiūtė – programuotoja, multimedijos ir kompiuterinio dizaino studentė VILNIUS TECH universitete. Programuoju žaidimus su Unity (C#), Android programėles su Kotlin ir Jetpack Compose, o web projektus – su React ir PHP.',
      'Domiuosi žaidimų kūrimo procesu nuo pirminės koncepcijos ir scenarijaus iki dvimatės ir trimatės aplinkos kūrimo bei žaidimo mechanikų.',
      'Mano kelyje yra tiek savarankiškų, tiek komandinių projektų. Komandiniame darbe išmokau vertinti kiekvieno nario indėlį ir bendradarbiavimo svarbą, o savarankiški projektai išmokė prisiimti atsakomybę už visą procesą – nuo idėjos iki veikiančio rezultato.',
    ],

    projectsTitle: 'Projektai',
    gamesTitle: 'Žaidimai',
    webTitle: 'Web projektai',
    appsTitle: 'Programėlės',
    openProject: 'atidaryti projektą',

    contactTitle: 'Susisiekime',
    contactDesc: 'Esu programuotoja, besidominti žaidimų, mobiliųjų programėlių ir web kūrimu, ir ieškau praktikos ar darbo šiose srityse. Jei turite pasiūlymą – rašykite, atsakysiu.',
    email: 'EL.PAŠTAS',

    kind: 'Tipas',
    genre: 'Žanras',
    year: 'Metai',
    levels: 'Lygiai',
    team: 'Projektas',
    role: 'Rolė',
    tools: 'Įrankiai',
    gallery: 'NUOTRAUKŲ GALERIJA',
    toGallery: 'Į galeriją',
    back: 'Atgal',
    prevLevel: 'Ankstesnė nuotrauka',
    nextLevel: 'Kita nuotrauka',
  },

  en: {
    pageTitle: 'Rusnė Stankevičiūtė – Portfolio',
    langSwitch: 'Language',
    menu: 'Menu',
    nav: { about: 'About', projects: 'Projects', contact: 'Contact' },

    heroSpecs: ['Game Developer', 'Programmer'],
    heroDesc: 'I create interactive 2D and 3D game experiences that bring together game mechanics, environment design and visual storytelling.',
    ctaWork: 'View my work',
    ctaContact: 'Get in touch',

    aboutTitle: 'About me',
    about: [
      'I’m Rusnė Stankevičiūtė, a programmer and Multimedia and Computer Design student at VILNIUS TECH. I build games with Unity (C#), Android apps with Kotlin and Jetpack Compose, and web projects with React and PHP.',
      'I’m interested in the whole game development process – from the initial concept and script to building 2D and 3D environments and game mechanics.',
      'My path includes both solo and team projects. Teamwork taught me to value every member’s contribution and the importance of collaboration, while solo projects taught me to take ownership of the whole process – from an idea to a working result.',
    ],

    projectsTitle: 'Projects',
    gamesTitle: 'Games',
    webTitle: 'Web projects',
    appsTitle: 'Apps',
    openProject: 'open project',

    contactTitle: 'Let’s connect',
    contactDesc: 'I’m a programmer interested in game, mobile app and web development, looking for an internship or a job in these fields. If you have an offer, drop me a message – I’ll get back to you.',
    email: 'EMAIL',

    kind: 'Type',
    genre: 'Genre',
    year: 'Year',
    levels: 'Levels',
    team: 'Project',
    role: 'Role',
    tools: 'Tools',
    gallery: 'GALLERY',
    toGallery: 'Open gallery',
    back: 'Back',
    prevLevel: 'Previous slide',
    nextLevel: 'Next slide',
  },
};

// Grąžina projekto duomenis pasirinkta kalba: angliški laukai (project.en)
// pakeičia lietuviškus, jei jie nurodyti
export function localizeProject(project, lang) {
  if (!project) return project;
  return lang === 'en' && project.en ? { ...project, ...project.en } : project;
}

// Tekstas, kuris gali būti { lt, en } objektas arba paprasta eilutė
export function pick(value, lang) {
  return value && typeof value === 'object' ? (value[lang] ?? value.lt) : value;
}

// ── KONTEKSTAS ────────────────────────────────────────────────────────────────

const LangContext = createContext({ lang: 'lt', setLang: () => {}, t: STRINGS.lt });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = STRINGS[lang].pageTitle;
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* nesvarbu */ }
    // Jei kalba buvo nurodyta adrese (?lang=), atnaujiname jį, kad
    // perkrovus puslapį liktų pasirinkta kalba
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang') && url.searchParams.get('lang') !== lang) {
      url.searchParams.set('lang', lang);
      window.history.replaceState(window.history.state, '', url);
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: STRINGS[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

// ── JUNGIKLIS LT / EN ─────────────────────────────────────────────────────────

export function LangSwitch({ className = '' }) {
  const { lang, setLang, t } = useLang();
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t.langSwitch}>
      {LANGS.map((l, i) => (
        <span key={l} className="lang-switch-item">
          {i > 0 && <span className="lang-switch-sep" aria-hidden="true">/</span>}
          <button
            type="button"
            className={`lang-switch-btn${lang === l ? ' is-active' : ''}`}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            lang={l}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
