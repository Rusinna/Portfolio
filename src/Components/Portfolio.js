import { useState, useEffect, useRef } from 'react';
import PlasmaCanvas from './PlasmaCanvas';
import GameMonitor from './GameMonitor';
import MarqueeStrip from './MarqueeStrip';
import ProjectPage from './ProjectPage';
import { useLang, LangSwitch, localizeProject } from '../i18n';
import Profile from '../pictures/profile.png';
import img2d from '../pictures/2d2.png';
import imgKeeper from '../pictures/Keeper_plakatas.png';
import img3d from '../pictures/3d2.png';
import imgKadras from '../pictures/kadras/pagrindinis.jpg';
import imgKadrasCard from '../pictures/kadras/kortele.jpg';
import imgKadrasBg from '../pictures/kadras/fonas.jpg';
import imgConverter from '../pictures/unitconverter/pagrindinis.jpg';
import imgConverterCard from '../pictures/unitconverter/kortele.jpg';
import imgCamera from '../pictures/cameraapp/pagrindinis.jpg';
import imgCameraCard from '../pictures/cameraapp/kortele.jpg';

//Icons
import IconMail from '../pictures/Gmail.svg';
import IconLinkedIn from '../pictures/LinkedIn.svg';
import IconGitHub from '../pictures/GitHub.svg';
import Logo from '../pictures/LOGO.svg';
import Zvaigzde from '../pictures/Zvaigzde.svg';

// Videos
import vidPlatformer from '../pictures/2D_platformeris.mp4';
import vidMaze from '../pictures/Tamsusis_labirintas.mp4';
import vidKeeper from '../pictures/Keeper_filmukas.mp4';

// SVG Titles
import titlePlatformer from '../pictures/PLATFORMINIS ŽAIDIMAS.svg';
import titleMaze from '../pictures/TAMSUSIS LABIRINTAS.svg';
import titleKeeper from '../pictures/KEEPER.svg';

// Mobile Plasma
import MobilePlasma1 from '../pictures/MobilePlasma1.1.svg';
import MobilePlasma2 from '../pictures/MobilePlasma1.2.svg';


// ── DATA ──────────────────────────────────────────────────────────────────────

// Nuorodų tekstai – i18n.js (t.nav.about ir t. t.)
const NAV_LINKS = [
  { href: '#about', key: 'about' },
  { href: '#projects', key: 'projects' },
  { href: '#contact', key: 'contact' },
];

// Lietuviški tekstai – pagrindiniai laukai, angliški – lauke `en`
// (pakeičia lietuviškus, kai pasirinkta anglų kalba).
// Pavadinimų paveikslėliai (titleSvg) – nupiešti logotipai, lieka tie patys;
// jei bus angliška versija, ją galima nurodyti en.titleSvg
const PROJECTS = [
  {
    id: 'p1', cat: '2d',
    title: '2D Platforminis Žaidimas',
    titleSvg: titlePlatformer,
    desc: "Dviejų lygių 2D platforminis žaidimas, sukurtas savarankiškai.",
    fullDesc: "Savarankiškai sukūriau dviejų lygių 2D platforminį žaidimą. Projekte kūriau žaidimo koncepciją, mechanikas, lygių dizainą ir programavimo logiką.\nVizualiniams elementams daugiausia naudojau sprite'us iš viešai prieinamų šaltinių, o dalį jų sukūriau pati.\nŠis projektas leido giliau suprasti žaidėjo patirties formavimą, fizikos principų taikymą ir lygių balansavimo procesą.",
    bgColor: '#131026',
    image: img2d,
    video: vidPlatformer,
    year: '2023',
    genre: 'PLATFORMERIS',
    levels: '2',
    team: 'SAVARANKIŠKAS',
    role: 'PROGRAMAVIMAS, DIZAINAS',
    tools: 'UNITY (C#), ADOBE ILLUSTRATOR', // vienodi abiem kalbomis
    gallery: [],
    en: {
      team: 'SOLO',
      role: 'PROGRAMMING, DESIGN',
      title: '2D Platformer',
      desc: 'A two-level 2D platformer, developed independently.',
      fullDesc: "I independently developed a two-level 2D platformer. I worked on the game concept, mechanics, level design and programming logic.\nFor the visuals I mostly used sprites from publicly available sources and created some of them myself.\nThis project gave me a deeper understanding of shaping the player experience, applying physics principles and balancing levels.",
      genre: 'PLATFORMER',
    },
  },
  {
    id: 'p3', cat: '3d',
    title: 'Tamsusis Labirintas',
    titleSvg: titleMaze,
    desc: "Dviejų lygių pirmojo asmens 3D žaidimas, vykstantis tamsioje, riboto matomumo labirinto aplinkoje.",
    fullDesc: "„Tamsusis labirintas“ – dviejų lygių pirmojo asmens 3D žaidimas, vykstantis tamsioje, riboto matomumo labirinto aplinkoje. Veikėjas turi pabėgti iš labirinto, kol jį seka pabaisa – šliaužikas.\nŽaidimą sukūriau savarankiškai. Suprogramavau pagrindines žaidimo sistemas: veikėjo judėjimą, labirinto logiką, susidūrimų sistemą ir žaidimo būsenų valdymą. Veikėjo ranką sumodeliavau pati, kitus 3D modelius naudojau iš Unity Asset Store.\nŠliaužiko navigacijai ir veikėjo sekimui integravau Unity NavMesh komponentus.",
    bgColor: '#131026',
    image: img3d,
    video: vidMaze,
    year: '2024',
    genre: 'GALVOSŪKIŲ',
    levels: '2',
    team: 'SAVARANKIŠKAS',
    role: 'PROGRAMAVIMAS, DIZAINAS',
    tools: 'UNITY (C#), ADOBE ILLUSTRATOR',
    gallery: [],
    en: {
      team: 'SOLO',
      role: 'PROGRAMMING, DESIGN',
      title: 'Dark Labyrinth',
      desc: 'A two-level first-person 3D game set in a dark labyrinth with limited visibility.',
      fullDesc: "“Dark Labyrinth” is a two-level first-person 3D game set in a dark labyrinth with limited visibility. The player has to escape the labyrinth while being hunted by a monster – the Crawler.\nI developed the game independently. I programmed the core game systems: player movement, labyrinth logic, the collision system and game state management. I modeled the player’s hand myself; the other 3D models come from the Unity Asset Store.\nI integrated Unity NavMesh components so the Crawler can navigate the labyrinth and track down the player.",
      genre: 'PUZZLE',
    },
  },
  {
    id: 'p2', cat: '3d',
    title: 'Keeper',
    titleSvg: titleKeeper,
    titleSmall: true, // mažesnis pavadinimo SVG projekto puslapyje
    desc: 'Trijų lygių 3D galvosūkių žaidimas 2035 m. požeminėje sėklų saugykloje.',
    fullDesc: "„Keeper“ – trijų lygių 3D galvosūkių žaidimas, kurio veiksmas vyksta 2035 metais požeminėje kapsulėje. Žaidėjas valdo robotą Keep, kurio tikslas – sustabdyti dirbtinį intelektą Aurą ir išgelbėti vertingas augalų sėklas. Žaidimas turi naratyvą.\nKomandoje buvau atsakinga už programavimą – suprogramavau visą žaidimą. Taip pat sumodeliavau galerijoje rodomus 3D objektus, o kitus modelius kūrė komandos nariai.",
    bgColor: '#131026',
    image: imgKeeper,
    video: vidKeeper,
    year: '2025',
    genre: 'GALVOSŪKIŲ',
    levels: '3',
    team: 'KOMANDINIS',
    role: 'PROGRAMAVIMAS, 3D MODELIAVIMAS',
    tools: 'UNITY (C#), BLENDER',
    gallery: [],
    en: {
      team: 'TEAM',
      role: 'PROGRAMMING, 3D MODELING',
      desc: 'A three-level 3D puzzle game set in an underground seed vault in 2035.',
      fullDesc: "“Keeper” is a three-level 3D puzzle game set in 2035 in an underground capsule. The player controls Keep, a robot whose mission is to stop the AI Aura and save precious plant seeds. The game is story-driven.\nIn the team, I was responsible for programming – I programmed the entire game. I also modeled the 3D objects shown in the gallery; the other models were made by my teammates.",
      genre: 'PUZZLE',
    },
  },
];

// Web projektai – atskira skiltis po žaidimais. Neturi video ir pavadinimo
// SVG: projekto puslapyje fone rodoma ekrano nuotrauka (image), pavadinimas –
// tekstu. Vietoj žanro – tipas (kind)
const WEB_PROJECTS = [
  {
    id: 'kadras', cat: 'web',
    title: 'KADRAS',
    desc: 'Fotografavimo ir filmavimo įrangos nuomos platforma.',
    fullDesc: "KADRAS – internetinė fotografavimo ir filmavimo įrangos nuomos platforma. Fotografai, videografai ir kūrybinių industrijų studentai joje gali išsinuomoti fotoaparatų, objektyvų, apšvietimo ir kitos įrangos, o savininkai – išnuomoti savo įrangą.\nPlatformoje yra įrangos katalogas su filtrais ir komplektų pasiūlymais, rezervacijų kalendorius su automatiniu patvirtinimu, du atsiėmimo būdai (visą parą veikianti spintelė arba gyvai pas savininką), atsiliepimai ir atskiros nuomininko bei savininko paskyros.\nTai Programų sistemų inžinerijos kursinis projektas, kurį kūrėme dviese: nuo projekto plano, reikalavimų specifikacijos ir dizaino Figmoje iki veikiančios sistemos, jos testavimo ir vartotojo vadovo. Komandoje buvau atsakinga už programavimą ir duomenų bazės sukūrimą.",
    bgColor: '#161616',
    image: imgKadras,
    cardImage: imgKadrasCard, // kortelei – vertikali ištrauka iš nuotraukos
    bgImage: imgKadrasBg, // projekto puslapio fonui – nuotrauka be teksto
    year: '2026',
    kind: 'WEB PLATFORMA',
    team: 'KOMANDINIS',
    role: 'PROGRAMAVIMAS, DUOMENŲ BAZĖ',
    tools: 'PHP, MYSQL, JAVASCRIPT, FIGMA',
    gallery: [],
    en: {
      desc: 'A photo and video equipment rental platform.',
      fullDesc: "KADRAS is an online rental platform for photo and video equipment. Photographers, videographers and creative industry students can rent cameras, lenses, lighting and other gear, while owners can list their own equipment for rent.\nThe platform includes an equipment catalog with filters and bundle suggestions, a reservation calendar with automatic confirmation, two pickup options (a 24/7 locker or in person from the owner), reviews, and separate renter and owner accounts.\nIt is a Software Systems Engineering course project that we built as a team of two – from the project plan, requirements specification and Figma design to a working system, its testing and the user manual. In the team, I was responsible for programming and building the database.",
      kind: 'WEB PLATFORM',
      team: 'TEAM',
      role: 'PROGRAMMING, DATABASE',
    },
  },
];

// Android programėlės – kaip web projektai: be video ir pavadinimo SVG.
// image – keli programėlės ekranai greta (16:9), cardImage – vienas ekranas
const APP_PROJECTS = [
  {
    id: 'akimirka', cat: 'app',
    title: 'Akimirka',
    desc: 'Android programėlė akimirkai užfiksuoti, kūrybiškai pagražinti ir ja pasidalinti.',
    fullDesc: "„Akimirka“ – Android programėlė, skirta užfiksuoti akimirką ir iš karto ją kūrybiškai pagražinti: linksmai asmenukei, sveikinimui ar įrašui socialiniuose tinkluose. Visas kelias nuo kadro iki pasidalinimo telpa vienoje programėlėje. Fotografuojama per CameraX: galima rinktis priekinę ar galinę kamerą ir laikmatį.\nML Kit atpažįsta veidus nuotraukoje, todėl ausys, nosis, akys, ūsai ar gėlių vainikas automatiškai uždedami ant veido, o veidą galima ir sulieti ar supikseliuoti. Redaktoriuje galima piešti pirštu, pridėti tekstą ar sveikinimą, rėmelį ir filtrą; veiksmus galima atšaukti ir grąžinti.\nNuotrauką galima pasukti, apversti, apkirpti pagal pasirinktą santykį ir koreguoti šviesumą, kontrastą bei sodrumą. Galima redaguoti ir nuotrauką iš telefono galerijos. Išsaugotos nuotraukos rodomos programėlės galerijoje, iš kurios jas galima atidaryti, redaguoti, ištrinti ar pasidalinti bet kurioje programėlėje. Programėlė veikia lietuvių ir anglų kalbomis.",
    bgColor: '#0e0c12',
    image: imgCamera,
    cardImage: imgCameraCard,
    year: '2026',
    kind: 'ANDROID PROGRAMĖLĖ',
    team: 'SAVARANKIŠKAS',
    role: 'PROGRAMAVIMAS, DIZAINAS',
    tools: 'KOTLIN, JETPACK COMPOSE, CAMERAX, ML KIT',
    gallery: [],
    en: {
      title: 'Akimirka',
      desc: 'An Android app for capturing a moment, giving it a creative touch and sharing it.',
      fullDesc: "Akimirka (Lithuanian for “a moment”) is an Android app for capturing a moment and instantly giving it a creative touch – for a fun selfie, a greeting or a social media post. The whole journey, from the shot to sharing it, happens in one app. Photos are taken with CameraX, with a front or back camera and a self-timer.\nML Kit detects faces in the photo, so ears, a nose, eyes, a mustache or a flower crown are placed on the face automatically, and a face can also be blurred or pixelated. The editor supports finger drawing, text and greetings, frames and filters, with undo and redo.\nA photo can be rotated, mirrored, cropped to a chosen aspect ratio, and its brightness, contrast and saturation adjusted. Photos from the phone’s gallery can be edited too. Saved photos appear in the app’s own gallery, where they can be opened, edited, deleted or shared to any app. The app is available in Lithuanian and English.",
      kind: 'ANDROID APP',
      team: 'SOLO',
      role: 'PROGRAMMING, DESIGN',
    },
  },
  {
    id: 'vienetu-keitiklis', cat: 'app',
    title: 'Vienetų keitiklis',
    desc: 'Android vienetų ir valiutų keitiklis su tikrais ECB kursais.',
    fullDesc: "Vienetų keitiklis – Android programėlė, kuri konvertuoja ilgį, svorį, valiutą, temperatūrą, plotą, tūrį, greitį ir duomenų kiekį.\nValiutų kursai gaunami iš Europos centrinio banko per Frankfurter API ir išsaugomi telefone, todėl keitiklis veikia ir be interneto. Konvertavimus galima išsaugoti istorijoje (Room duomenų bazė), filtruoti pagal kategoriją ir ištrinti.\nNustatymuose galima pasirinkti kalbą (lietuvių ar anglų), tamsią temą ir skaičių po kablelio kiekį – jie išlieka uždarius programėlę (DataStore). Programėlė sukurta pagal MVVM architektūrą, o skaičiavimų logika patikrinta vienetų testais.",
    bgColor: '#0e0c12',
    image: imgConverter,
    cardImage: imgConverterCard,
    year: '2026',
    kind: 'ANDROID PROGRAMĖLĖ',
    team: 'SAVARANKIŠKAS',
    role: 'PROGRAMAVIMAS, DIZAINAS',
    tools: 'KOTLIN, JETPACK COMPOSE, ROOM, DATASTORE',
    gallery: [],
    en: {
      title: 'Unit Converter',
      desc: 'An Android unit and currency converter with live ECB rates.',
      fullDesc: "Unit Converter is an Android app that converts length, weight, currency, temperature, area, volume, speed and data size.\nCurrency rates come from the European Central Bank via the Frankfurter API and are cached on the phone, so the converter also works offline. Conversions can be saved to a history (Room database), filtered by category and deleted.\nIn the settings you can choose the language (Lithuanian or English), a dark theme and the number of decimal places – they persist after the app is closed (DataStore). The app follows the MVVM architecture, and the conversion logic is covered by unit tests.",
      kind: 'ANDROID APP',
      team: 'SOLO',
      role: 'PROGRAMMING, DESIGN',
    },
  },
];

const ALL_PROJECTS = [...PROJECTS, ...WEB_PROJECTS, ...APP_PROJECTS];

// Kortelių stulpeliai: 4 projektai → 2×2 planšetėje, 4 eilutėje dideliame
// ekrane; kitaip – po 3 eilutėje (kad neliktų vienos kortelės eilutėje)
const colClass = list => (list.length % 4 === 0 ? 'col-sm-6 col-xl-3' : 'col-sm-6 col-lg-4');


// ── PROJECT CARD ──────────────────────────────────────────────────────────────

function ProjectCard({ project: base, hidden, onClick }) {
  const { lang, t } = useLang();
  const project = localizeProject(base, lang);
  const [bgImg] = useState(project.cardImage || project.image || null);
  const open = () => !hidden && onClick(base);

  return (
    <div
      className={`pcard${hidden ? ' pcard--hidden' : ''}`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${project.title} – ${t.openProject}`}
    >
      {/* SVG kampų rėmeliai */}
      <svg className="pcard-corner pcard-corner--tl" viewBox="0 0 24 24" fill="none">
        <path d="M2 22V2h20" stroke="var(--red)" strokeWidth="2">
        </path>
      </svg>
      <svg className="pcard-corner pcard-corner--br" viewBox="0 0 24 24" fill="none">
        <path d="M22 2v20H2" stroke="var(--red)" strokeWidth="2">
        </path>
      </svg>

      {/* Fonas */}
      <div className="pcard-bg" style={{
        backgroundColor: project.bgColor,
        backgroundImage: bgImg ? `url(${bgImg})` : 'none',
      }} />

      {/* Info */}
      <div className="pcard-info">
        <div className="pcard-cat">
          {project.catLabel}
        </div>
        <h3 className="pcard-title">{project.title}</h3>
        <p className="pcard-desc">{project.desc}</p>
      </div>


    </div>
  );
}

// ── HELPERS ───────────────────────────────────────────────────────────────────

// Grąžina true/false pagal CSS media query ir atsinaujina keičiant lango dydį
function useMediaQuery(query) {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches;
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const fn = () => setMatches(mq.matches);
    fn();
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, [query]);
  return matches;
}

const projectFromHash = () => {
  const m = window.location.hash.match(/^#projektas\/(.+)$/);
  return m ? ALL_PROJECTS.find(p => p.id === m[1]) || null : null;
};

// ── MAIN ──────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const { lang, t } = useLang();
  const [loaded, setLoaded] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(projectFromHash);

  const curRef = useRef(null);
  const ringRef = useRef(null);
  const savedScroll = useRef(null);

  // Monitorius rodomas tik vienoje vietoje (viršuje ≤991px, dešinėje ≥992px),
  // kad vienu metu neveiktų du žaidimai
  const monitorOnTop = useMediaQuery('(max-width: 991px)');
  // Savas kursorius – tik įrenginiams su pele
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');


  // Loader
  useEffect(() => {
    const id = setTimeout(() => setLoaded(true), 1200);
    return () => clearTimeout(id);
  }, []);

  // Projekto puslapis turi savo adresą (#projektas/p1), todėl veikia naršyklės
  // „Atgal“ mygtukas ir puslapio atnaujinimas
  const openProject = (project) => {
    savedScroll.current = window.scrollY;
    window.history.pushState(null, '', `#projektas/${project.id}`);
    setActiveProject(project);
  };

  const closeProject = () => {
    if (window.location.hash.startsWith('#projektas/')) {
      window.history.back(); // popstate uždarys projektą
    } else {
      setActiveProject(null);
    }
  };

  useEffect(() => {
    const onPop = () => setActiveProject(projectFromHash());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Grįžus iš projekto – atstatome slinkties vietą (o ne metame į puslapio viršų)
  useEffect(() => {
    if (activeProject) {
      window.scrollTo(0, 0);
      return;
    }
    const y = savedScroll.current;
    if (y == null) return;
    savedScroll.current = null;
    requestAnimationFrame(() => {
      const html = document.documentElement;
      const prev = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, y);
      html.style.scrollBehavior = prev;
    });
  }, [activeProject]);

  // Atidarytas mobilus meniu – užrakiname puslapio slinkimą
  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    if (!navOpen) return;
    const onKey = (e) => e.key === 'Escape' && setNavOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navOpen]);


  // Nav scroll
  useEffect(() => {
    const fn = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Custom cursor
  useEffect(() => {
    if (!finePointer) return;
    let mx = 0, my = 0, rx = 0, ry = 0, rafId;
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      if (curRef.current) {
        curRef.current.style.left = mx + 'px';
        curRef.current.style.top = my + 'px';
      }
    };
    document.addEventListener('mousemove', onMove, { passive: true });
    const loop = () => {
      rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px';
        ringRef.current.style.top = ry + 'px';
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(rafId); document.removeEventListener('mousemove', onMove); };
  }, [finePointer, activeProject]);

  // Cursor hover
  useEffect(() => {
    if (!loaded || activeProject || !finePointer) return;
    const add = () => { curRef.current?.classList.add('hov'); ringRef.current?.classList.add('hov'); };
    const rem = () => { curRef.current?.classList.remove('hov'); ringRef.current?.classList.remove('hov'); };
    const els = document.querySelectorAll('a,button,.pcard,.pfbtn');
    els.forEach(el => {
      el.addEventListener('mouseenter', add);
      el.addEventListener('mouseleave', rem);
    });
    return () => els.forEach(el => {
      el.removeEventListener('mouseenter', add);
      el.removeEventListener('mouseleave', rem);
    });
  }, [loaded, activeProject, finePointer]);

  // Scroll reveal
  useEffect(() => {
    if (!loaded || activeProject) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('vis')),
      { threshold: 0.07 }
    );
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.remove('vis');
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, [loaded, activeProject]);

  // Telefone apatinis plazmos piešinys (#contact) turi prasidėti ties
  // paskutinės projekto kortelės viršumi. Atstumą nuo kortelės viršaus iki
  // #contact viršaus perduodame CSS kintamuoju --plasma-reach.
  // offsetTop neįskaito reveal animacijos transform, todėl matavimas tikslus.
  useEffect(() => {
    if (!loaded || activeProject) return;
    const contact = document.getElementById('contact');
    const wrap = contact?.parentElement;
    if (!contact || !wrap) return;
    const topIn = (el) => {
      let y = 0;
      while (el && el !== wrap) { y += el.offsetTop; el = el.offsetParent; }
      return y;
    };
    const update = () => {
      const cards = document.querySelectorAll('#projects .pcard');
      const last = cards[cards.length - 1];
      if (!last) return;
      const reach = Math.max(0, topIn(contact) - topIn(last));
      contact.style.setProperty('--plasma-reach', `${reach}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(wrap);
    window.addEventListener('resize', update);
    return () => { ro.disconnect(); window.removeEventListener('resize', update); };
  }, [loaded, activeProject, lang]);

  // Jei aktyvus projektas – rodome ProjectPage
  if (activeProject) {
    return (
      <ProjectPage
        project={localizeProject(activeProject, lang)}
        onBack={closeProject}
      />
    );
  }

  return (
    <>
      {/* LOADER */}
      <div className={`loader${loaded ? ' loader--done' : ''}`}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="34" stroke="var(--red)" strokeWidth="1" strokeDasharray="8 5">
            <animateTransform attributeName="transform" type="rotate"
              from="0 40 40" to="360 40 40" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="40" cy="40" r="20" stroke="#9CC1D9" strokeWidth="0.5" strokeDasharray="3 7">
            <animateTransform attributeName="transform" type="rotate"
              from="360 40 40" to="0 40 40" dur="5s" repeatCount="indefinite" />
          </circle>
          <circle cx="40" cy="40" r="5" fill="var(--red)">
            <animate attributeName="r" values="4;7;4" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </svg>
        <div className="loader-bar"><div className="loader-bar-fill" /></div>
        <span className="loader-txt">Loading</span>
      </div>

      {/* CURSOR */}
      {finePointer && <div ref={curRef} id="cur" />}
      {finePointer && <div ref={ringRef} id="cur-ring" />}

      {/* ── NAV ── */}
      <nav className={`pnav${navScrolled ? ' pnav--sc' : ''}${navOpen ? ' pnav--open' : ''}`}>
        <div className="container-fluid pnav-inner">

          {/* Left: Logo */}
          <div className="pnav-left">
            {/* Logotipo proporcijos 246:150 – 80px pločio, 49px aukščio (be tuščių
                juostų virš ir po juo). Piešinio kairėje yra ~3px skaidrus kraštas,
                todėl -3px – kad vizualiai būtų tiek pat nuo krašto kaip meniu dešinėje */}
            <img src={Logo} alt="logo" style={{ height: 49, width: 80, objectFit: 'contain', marginLeft: -3, display: 'block' }} />
          </div>

          {/* Center: Links */}
          <ul className={`pnav-links${navOpen ? ' open' : ''}`}>
            {NAV_LINKS.map(({ href, key }) => (
              <li key={href}>
                <a href={href} onClick={() => setNavOpen(false)}>
                  {t.nav[key]}
                </a>
              </li>
            ))}
            {/* Telefone ir planšetėje kalbos – atidarytame meniu po nuorodomis
                (kompiuteryje paslėpta, ten jungiklis dešinėje juostos pusėje) */}
            <li className="pnav-lang-item">
              <LangSwitch />
            </li>
          </ul>

          {/* Right: kalbos jungiklis (kompiuteryje) + Hamburger */}
          <div className="pnav-right">
            <LangSwitch />
            <button
              className={`pnav-hbg${navOpen ? ' open' : ''}`}
              onClick={() => setNavOpen(v => !v)}
              aria-label={t.menu}
              aria-expanded={navOpen}
            >
              <span /><span /><span />
            </button>
          </div>

        </div>
      </nav>


      {/* ── HERO ── */}
      <section id="hero" style={{ position: 'relative' }}>
        {/* Plasma fonas */}
        <div className="hero-plasma">
          <PlasmaCanvas />
        </div>
        {/* Gradientai */}
        <div className="hero-grad-left" />
        <div className="hero-grad-bottom" />

        {/* Hero turinys */}
        <div className="container-fluid hero-container">

          {/* Monitorius VIRŠ teksto — rodomas tik tablet/mobile (<768px) */}
          <div className="hero-monitor-top">
            {monitorOnTop && <GameMonitor />}
          </div>

          <div className="hero-wrapper">
            <div className="row align-items-end hero-row">

              {/* KAIRĖ – tekstas */}
              <div className="col-lg-5 hero-left">

                <h1 className="hero-name">
                  RUSNĖ<br /><em>STANKEVIČIŪTĖ</em>
                </h1>
                <div className="px-3 px-lg-0">
                  <div className="hero-specs">
                    {t.heroSpecs.map((s, i) => (
                      <span key={i} className="hero-spec">
                        {i !== 0 && <img src={Zvaigzde} alt="" width="14" height="14" />}
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="hero-desc">{t.heroDesc}</p>
                  <div className="hero-cta">
                    <a href="#projects" className="pbtn pbtn--fill">
                      {t.ctaWork}
                    </a>
                    <a href="#contact" className="pbtn pbtn--outline">{t.ctaContact}</a>
                  </div>
                </div>
              </div>

              {/* DEŠINĖ – žaidimas, rodomas tik desktop (≥769px tarpinis + ≥lg) */}
              <div className="col-lg-7 hero-right">
                {!monitorOnTop && <GameMonitor />}
              </div>
            </div>
          </div>
        </div>
        {/* ── MARQUEE (bottom) ── */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', zIndex: 3 }}>
          <MarqueeStrip />
        </div>
      </section>



      {/* ── CONTENT WRAPPER ── */}
      <div className="content-bg-wrap">

        {/* ── APIE ── */}
        <section id="about">
          <div className="container-fluid" style={{ paddingLeft: 48, paddingRight: 48 }}>
            <div className="row">
              <div className="col-12">
                <h2 className="sec-title reveal">{t.aboutTitle}</h2>
              </div>
            </div>
            <div className="row g-5">

              {/* Nuotrauka */}
              <div className="col-md-6 col-lg-5 about-photo-col reveal">
                <div className="about-photo-wrap" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                  {/* SVG kampų rėmeliai */}
                  <svg className="about-corner about-corner--tl" viewBox="0 0 24 24" fill="none">
                    <path d="M2 22V2h20" stroke="var(--red)" strokeWidth="2"></path>
                  </svg>
                  <svg className="about-corner about-corner--br" viewBox="0 0 24 24" fill="none">
                    <path d="M22 2v20H2" stroke="var(--red)" strokeWidth="2"></path>
                  </svg>
                  <img src={Profile} alt="Rusnė Stankevičiūtė" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
              </div>


              {/* Tekstas */}
              <div className="col-md-6 col-lg-7 about-text-col reveal" style={{ transitionDelay: '0.15s' }}>
                <div className="about-text">
                  {t.about.map((para, i) => <p key={i}>{para}</p>)}
                </div>


              </div>
            </div>
          </div>
        </section>

        {/* Plazmos piešinys tarp skyrių – rodomas tik ≤1199px (CSS).
            Neužima vietos (aukštis 0): guli fone ir užlenda po abiem skyriais */}
        <div className="plasma-divider plasma-divider--left" aria-hidden="true">
          <div className="plasma-divider__art">
            <img src={MobilePlasma1} alt="" />
          </div>
        </div>

        {/* ── PROJEKTAI ── */}
        <section id="projects">
          <div className="container-fluid" style={{ paddingLeft: 48, paddingRight: 48 }}>
            <h2 className="sec-title reveal">{t.projectsTitle}</h2>

            {/* Skiltys: žaidimai, web projektai ir programėlės (kortelės tokio pat dydžio) */}
            {[
              { key: 'games', title: t.gamesTitle, list: PROJECTS },
              { key: 'web', title: t.webTitle, list: WEB_PROJECTS },
              { key: 'apps', title: t.appsTitle, list: APP_PROJECTS },
            ].map((group, gi) => (
              <div key={group.key} className={`proj-group${gi > 0 ? ' proj-group--next' : ''}`}>
                <h3 className="sec-subtitle reveal">{group.title}</h3>
                <div className="row g-4">
                  {group.list.map((p, i) => (
                    <div
                      key={p.id}
                      className={`${colClass(group.list)} reveal`}
                      style={{ transitionDelay: `${i * 0.1}s` }}
                    >
                      <ProjectCard
                        project={p}
                        onClick={openProject}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── KONTAKTAI ── */}
        <section id="contact">
          {/* Antras plazmos piešinys (tik telefone) – nuo paskutinės projekto
              kortelės viršaus iki puslapio apačios (žr. --plasma-reach) */}
          <div className="plasma-contact" aria-hidden="true">
            <img src={MobilePlasma2} alt="" />
          </div>
          <div className="container-fluid" style={{ paddingLeft: 48, paddingRight: 48 }}>
            {/* Title — full width */}
            <div className="row">
              <div className="col-12 reveal">
                <h2 className="contact-title">{t.contactTitle}</h2>
              </div>
            </div>
            {/* Desc + Icons — same row, aligned top */}
            {/* Aprašymas kairėje, ikonos dešinėje – visuose ekranuose */}
            <div className="row align-items-start g-3 g-sm-4 g-lg-5 flex-nowrap contact-row">
              <div className="col reveal">
                <p className="contact-desc">{t.contactDesc}</p>
              </div>

              <div className="col-auto reveal" style={{ transitionDelay: '0.15s' }}>
                <div className="contact-links-horizontal">
                  <a href="mailto:www.rusnstan@gmail.com" className="contact-link-button btn-mail">
                    <span className="contact-text">{t.email}</span>
                    <img src={IconMail} alt="email" className="contact-icon" />
                  </a>

                  <a href="https://www.linkedin.com/in/rusn%C4%97-stankevi%C4%8Di%C5%ABt%C4%97-946b90261/" target="_blank" rel="noreferrer" className="contact-link-button btn-linkedin">
                    <span className="contact-text">LINKEDIN</span>
                    <img src={IconLinkedIn} alt="LinkedIn" className="contact-icon" />
                  </a>

                  <a href="https://github.com/Rusinna" target="_blank" rel="noreferrer" className="contact-link-button btn-github">
                    <span className="contact-text">GITHUB</span>
                    <img src={IconGitHub} alt="GitHub" className="contact-icon" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </section>
      </div>
    </>
  );
}