import { useEffect, useRef, useState } from 'react';
import ArrowSvg from '../pictures/Rodykle.svg';
import PlasmaBg from '../pictures/Plasma3.1.svg';
import MobilePlasmaBg from '../pictures/MobilePlasma3.1.svg';
import PlasmaCorner from '../pictures/Plasma3.2.svg';
import Keeper1 from '../pictures/Keeper1.png';
import Keeper2 from '../pictures/Keeper2.png';
import Keeper3 from '../pictures/Keeper3.png';
import P2d1 from '../pictures/2d1.png';
import P2d from '../pictures/2d.png';
import P3d1 from '../pictures/3d1.png';
import P3d from '../pictures/3d.png';
import V125 from '../pictures/0001-0125.mp4';
import V250 from '../pictures/0001-0250.mp4';
import V060 from '../pictures/0001-0060.mp4';
import V240 from '../pictures/0001-0240.mp4';
import KadrasHome from '../pictures/kadras/pagrindinis.jpg';
import KadrasCatalog from '../pictures/kadras/katalogas.jpg';
import KadrasItem from '../pictures/kadras/iranga.jpg';
import KadrasCalendar from '../pictures/kadras/kalendorius.jpg';
import KadrasOrder from '../pictures/kadras/uzsakymas.jpg';
import KadrasOwner from '../pictures/kadras/savininkas.jpg';
import KadrasBookings from '../pictures/kadras/rezervacijos.jpg';
import KadrasBundles from '../pictures/kadras/komplektai.jpg';
import KadrasRenter from '../pictures/kadras/nuomininkas.jpg';
import KadrasNewItem from '../pictures/kadras/nauja_iranga.jpg';
import CameraAdjust from '../pictures/cameraapp/koregavimas.png';
import CameraEditor from '../pictures/cameraapp/redagavimas.png';
import CameraGallery from '../pictures/cameraapp/galerija.png';
import ConverterMain from '../pictures/unitconverter/konvertavimas.png';
import ConverterHistory from '../pictures/unitconverter/istorija.png';
import ConverterSettings from '../pictures/unitconverter/nustatymai.png';
import { useLang, pick } from '../i18n';
import ProjectInfo from './ProjectInfo';

// Skyrių pavadinimai abiem kalbomis
const LEVEL = n => ({ lt: `${n} LYGIS`, en: `LEVEL ${n}` });
const OBJECTS_3D = { lt: '3D OBJEKTAI', en: '3D OBJECTS' };
const S = (lt, en) => ({ lt, en });

const GALLERY_DATA = {
  p1: {
    sections: [
      { title: LEVEL(1), photos: [P2d1], type: 'image' },
      { title: LEVEL(2), photos: [P2d], type: 'image' },
    ]
  },
  p3: {
    sections: [
      { title: LEVEL(1), photos: [P3d1], type: 'image' },
      { title: LEVEL(2), photos: [P3d], type: 'image' },
    ]
  },


  p2: {
    sections: [
      { title: OBJECTS_3D, photos: [V125, V250, V060, V240], type: 'grid-video' },
      { title: LEVEL(1), photos: [Keeper1], type: 'image' },
      { title: LEVEL(2), photos: [Keeper2], type: 'image' },
      { title: LEVEL(3), photos: [Keeper3], type: 'image' },
    ]
  },

  // KADRAS – sistemos ekrano nuotraukos (iš projekto dokumentacijos)
  kadras: {
    sections: [
      { title: S('PAGRINDINIS', 'HOME'), photos: [KadrasHome], type: 'image' },
      { title: S('KATALOGAS', 'CATALOG'), photos: [KadrasCatalog], type: 'image' },
      { title: S('KOMPLEKTAI', 'BUNDLES'), photos: [KadrasBundles], type: 'image' },
      { title: S('ĮRANGA', 'EQUIPMENT'), photos: [KadrasItem], type: 'image' },
      { title: S('KALENDORIUS', 'CALENDAR'), photos: [KadrasCalendar], type: 'image' },
      { title: S('UŽSAKYMAS', 'ORDER'), photos: [KadrasOrder], type: 'image' },
      { title: S('NUOMININKAS', 'RENTER'), photos: [KadrasRenter], type: 'image' },
      { title: S('SAVININKAS', 'OWNER'), photos: [KadrasOwner], type: 'image' },
      { title: S('NAUJA ĮRANGA', 'NEW ITEM'), photos: [KadrasNewItem], type: 'image' },
      { title: S('REZERVACIJOS', 'BOOKINGS'), photos: [KadrasBookings], type: 'image' },
    ]
  },

  // Android programėlės – emuliatoriaus ekrano nuotraukos, po kelis ekranus greta
  'selfie-kamera': {
    sections: [
      { title: S('KOREGAVIMAS', 'ADJUSTING'), photos: [CameraAdjust], type: 'image' },
      { title: S('REDAKTORIUS', 'EDITOR'), photos: [CameraEditor], type: 'image' },
      { title: S('GALERIJA', 'GALLERY'), photos: [CameraGallery], type: 'image' },
    ]
  },
  'vienetu-keitiklis': {
    sections: [
      { title: S('KONVERTAVIMAS', 'CONVERTING'), photos: [ConverterMain], type: 'image' },
      { title: S('ISTORIJA', 'HISTORY'), photos: [ConverterHistory], type: 'image' },
      { title: S('NUSTATYMAI', 'SETTINGS'), photos: [ConverterSettings], type: 'image' },
    ]
  },
};

/* Corner frame */
function CornerFrame() {
  return (
    <>
      <svg className="about-corner about-corner--tl" viewBox="0 0 24 24" fill="none">
        <path d="M2 22V2h20" stroke="var(--red)" strokeWidth="2" />
      </svg>
      <svg className="about-corner about-corner--tr" viewBox="0 0 24 24" fill="none">
        <path d="M2 22V2h20" stroke="var(--red)" strokeWidth="2" />
      </svg>
      <svg className="about-corner about-corner--br" viewBox="0 0 24 24" fill="none">
        <path d="M22 2v20H2" stroke="var(--red)" strokeWidth="2" />
      </svg>
      <svg className="about-corner about-corner--bl" viewBox="0 0 24 24" fill="none">
        <path d="M22 2v20H2" stroke="var(--red)" strokeWidth="2" />
      </svg>
    </>

  );
}

/* Media slot */
function MediaSlot({ src, onUpload, animDelay, type = 'image', style = {}, parallax = false }) {
  const isVideo = type === 'video';
  const mediaRef = useRef(null);

  useEffect(() => {
    if (!parallax || !mediaRef.current) return;
    const el = mediaRef.current;

    const tick = () => {
      const parent = el.closest('[data-hx]');
      if (parent) {
        const hx = parseFloat(parent.getAttribute('data-hx') || 0);
        const panel = el.closest('[data-si]');
        const si = parseInt(panel?.getAttribute('data-si') || 0);
        const panelW = window.innerWidth;

        // Calculate relative position of panel in viewport
        const relX = (si * panelW) - hx;
        // Apply subtle parallax shift
        const shift = relX * 0.15;
        el.style.transform = `translateX(${shift}px) scale(1.15)`;
      }
      requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [parallax]);

  return (
    <div
      className="gal-item-anim"
      style={{
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        animationDelay: `${animDelay}s`,
        background: 'rgba(0,0,0,0.3)',
        ...style,
      }}

    >
      <div
        ref={mediaRef}
        style={{ width: '100%', height: '100%', transition: 'none', willChange: 'transform' }}
      >
        {src ? (
          <>
            {isVideo
              ? <video src={src} autoPlay loop muted playsInline
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
              : <img src={src} alt="" draggable="false"
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
            }

          </>
        ) : (
          <div className="gal-photo-empty" style={{ width: '100%', height: '100%' }}>
            <svg viewBox="0 0 48 48" fill="none" width="36" height="36">
              <rect x="2" y="2" width="44" height="44" stroke="var(--red)" strokeWidth="1.5" strokeDasharray="5 3" />
              <path d="M24 14v20M14 24h20" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span style={{ fontSize: 11, opacity: 0.5 }}>
              {isVideo ? 'Prideti video' : 'Prideti nuotrauka'}
            </span>
          </div>
        )}
      </div>
      {!isVideo && <CornerFrame />}

    </div>
  );
}


/* One horizontal panel — Desktop */
function Panel({ section, si, total, isMobile, onUpload }) {
  const { lang } = useLang();
  const isGrid = section.type === 'grid-video';
  const mediaRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const sync = () => {
      if (mediaRef.current && lineRef.current) {
        lineRef.current.style.height = mediaRef.current.offsetHeight + 'px';
      }
    };
    const t = setTimeout(sync, 80);
    window.addEventListener('resize', sync);
    const els = mediaRef.current?.querySelectorAll('img,video') || [];
    els.forEach(el => {
      el.addEventListener('load', sync);
      el.addEventListener('loadedmetadata', sync);
    });
    return () => { clearTimeout(t); window.removeEventListener('resize', sync); };
  }, []);

  return (
    <div
      data-si={si}
      className="gal-panel-wrapper-tablet"
      style={{
        flexShrink: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 'var(--gal-top)',
        paddingBottom: 40,
        boxSizing: 'border-box',
        borderLeft: 'none',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {/* Inner row wrapper — tablet makes this column-child */}
      <div className="gal-panel-inner-tablet" style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
      }}>

        {/* LEFT: red line + title */}
        <div className="gal-panel-title-col" style={{
          width: '28%',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          padding: '0 40px 0 var(--gal-x)',
          gap: 22,
          boxSizing: 'border-box',
        }}>
          <div ref={lineRef} style={{
            width: 1,
            height: 200,
            background: '#bf300f',
            flexShrink: 0,
            boxShadow: '0 0 15px rgba(191, 48, 15, 0.4)',
          }} />

          <h3 style={{
            fontFamily: 'var(--ff-mono)',
            fontSize: '3.5em',
            color: '#fff',
            margin: 0,
            letterSpacing: '0.05em',
            lineHeight: 1.1,
          }}>
            {pick(section.title, lang)}
          </h3>

          {/* Slide Counter. Kompiuteryje – absolute (skaičiuojama nuo skydelio):
              viršuje dešinėje, dešinysis kraštas = nuotraukos dešinysis kraštas;
              slenkant gali praeiti po „atgal“ rodykle – rodyklė lieka viršuje
              (z-index 500) ir visada paspaudžiama. Planšetėje (CSS) – toje
              pačioje eilutėje kaip lygio pavadinimas, dešinėje */}
          <div className="gal-slide-counter" style={{
            position: 'absolute',
            top: 40,
            right: 'var(--gal-x)',
            fontFamily: 'var(--ff-mono)',
            fontSize: 18,
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.1em',
            whiteSpace: 'nowrap',
            zIndex: 5,
          }}>
            <span style={{ color: '#fff' }}>{(si + 1).toString().padStart(2, '0')}</span>
            <span style={{ margin: '0 8px' }}>/</span>
            <span>{total.toString().padStart(2, '0')}</span>
          </div>
        </div>

        {/* RIGHT: media */}
        <div className="gal-panel-media" style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '0 var(--gal-x) 0 0',
          boxSizing: 'border-box',
        }}>
          {/* Nuotraukos dydis pagal laisvą ekrano aukštį – didesniame ekrane
              nuotrauka didėja, todėl nelieka didelių tuščių tarpų aplink ją */}
          {isGrid ? (
            // Vaizdo įrašai 16:9, tarpai 16px (stulpeliai) ir 9px (eilutės) –
            // tada 2×2 tinklelio aukštis lygiai toks pat kaip vienos 16:9
            // nuotraukos tokio pat pločio: viršus ir apačia sutampa
            <div ref={mediaRef} style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              columnGap: 16,
              rowGap: 9,
              width: '100%',
              maxWidth: 'calc((100vh - var(--gal-top) - 40px) * 16 / 9)',
            }}>
              {section.photos.map((src, pi) => (
                <MediaSlot
                  key={pi}
                  src={src}
                  animDelay={0.08 + pi * 0.07}
                  type="video"
                  parallax={false}
                  style={{ aspectRatio: '16/9', width: '100%' }}
                />
              ))}
            </div>
          ) : (
            <div ref={mediaRef} style={{ width: '100%', maxWidth: 'calc((100vh - var(--gal-top) - 40px) * 16 / 9)' }}>
              <MediaSlot
                src={section.photos[0]}
                onUpload={() => onUpload(`${si}_0`)}
                animDelay={0.1 + si * 0.07}
                type="image"
                parallax={false}
                style={{ width: '100%', aspectRatio: '16/9' }}
              />
            </div>
          )}
        </div>{/* end gal-panel-media */}

      </div>{/* end gal-panel-inner-tablet */}
    </div>
  );
}

/* One mobile horizontal panel — compact, vertical stack */
function MobilePanel({ section, si, total, onNav }) {
  const { lang, t } = useLang();
  const isGrid = section.type === 'grid-video';
  const isLast = si === total - 1;
  const pad = n => n.toString().padStart(2, '0');

  return (
    <div
      data-si={si}
      style={{
        flexShrink: 0,
        width: '100vw',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        boxSizing: 'border-box',
        padding: '20px 20px 8px',
        scrollSnapAlign: 'start',
        overflow: 'hidden',
      }}
    >
      {/* Lygio pavadinimas kairėje, lygio numeris dešinėje toje pačioje
          eilutėje; po jais – tarpas iki nuotraukos */}
      <div style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        margin: '4px 0 14px 0',
        flexShrink: 0,
        zIndex: 10,
      }}>
        <h3 style={{
          fontFamily: 'var(--ff-mono)',
          fontSize: '1.8em',
          color: '#fff',
          margin: 0,
          letterSpacing: '0.05em',
          lineHeight: 1.1,
        }}>
          {pick(section.title, lang)}
        </h3>

        <div style={{
          fontFamily: 'var(--ff-mono)',
          fontSize: 15,
          color: 'rgba(255,255,255,0.3)',
          letterSpacing: '0.1em',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          <span style={{ color: '#fff' }}>{pad(si + 1)}</span>
          <span style={{ margin: '0 6px' }}>/</span>
          <span>{pad(total)}</span>
        </div>
      </div>

      {/* Media — iškart po pavadinimu */}
      <div style={{
        width: '100%',
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 0,
      }}>
        {isGrid ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 8,
            width: '100%',
          }}>
            {section.photos.map((src, pi) => (
              <MediaSlot
                key={pi}
                src={src}
                animDelay={0.08 + pi * 0.07}
                type="video"
                parallax={false}
                style={{ aspectRatio: '16/9', width: '100%' }}
              />
            ))}
          </div>
        ) : (
          <div style={{ width: '100%' }}>
            <MediaSlot
              src={section.photos[0]}
              animDelay={0.1 + si * 0.07}
              type="image"
              parallax={false}
              style={{ width: '100%', aspectRatio: '16/9' }}
            />
          </div>
        )}
      </div>

      {/* Rodyklės „braukite į šoną“ – po nuotrauka, per centrą; paspaudus
          pereinama į kitą lygį (paskutiniame – atgal į ankstesnį) */}
      {total > 1 && (
        <button
          type="button"
          onClick={() => onNav(isLast ? -1 : 1)}
          aria-label={isLast ? t.prevLevel : t.nextLevel}
          style={{
            background: 'none',
            border: 'none',
            padding: '8px 12px',
            marginTop: 8,
            cursor: 'pointer',
            display: 'flex',
            flexShrink: 0,
            opacity: 0.85,
          }}
        >
          <HintArrows dir={isLast ? -1 : 1} />
        </button>
      )}
    </div>
  );
}



/* Trys animuotos rodyklės „braukite į šoną“ (dir: 1 – į dešinę, -1 – į kairę) */
function HintArrows({ dir = 1 }) {
  return (
    <span style={{
      display: 'inline-flex',
      gap: 4,
      transform: dir < 0 ? 'scaleX(-1)' : 'none',
    }}>
      {[0, 1, 2].map(i => (
        <svg key={i} width="20" height="14" viewBox="0 0 20 14" fill="none"
          style={{
            animation: 'galHintBounce 1.2s ease-in-out infinite',
            animationDelay: `${i * 0.18}s`,
          }}
        >
          <path d="M1 7h14M10 2l6 5-6 5" stroke="var(--red)" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
      <style>{`
        @keyframes galHintBounce {
          0%, 100% { transform: translateX(0); opacity: 0.4; }
          50%       { transform: translateX(5px); opacity: 1; }
        }
      `}</style>
    </span>
  );
}

/* Scroll hint arrows (kompiuteris / planšetė) */
function ScrollHint({ visible }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: 28,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      opacity: visible ? 0.7 : 0,
      transition: 'opacity 0.5s',
      pointerEvents: 'none',
      zIndex: 310,
    }}>
      <HintArrows />
    </div>
  );
}

/* ── MAIN COMPONENT ──────────────────────────────────────────────────────── */

export default function GalleryPage({ project, onBack, isMobile }) {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const wrapRef = useRef(null);   // outer wrapper — translated vertically
  const heroRef = useRef(null);   // hero + stats block
  const stripRef = useRef(null);   // horizontal panels — translated horizontally
  const progressRef = useRef(null);   // progress bar fill
  const pageRef = useRef(null);       // mobile: vertically scrolling page
  const stateRef = useRef({       // mutable scroll state (no re-render needed)
    targetY: 0,
    currentY: 0,
    raf: null,
  });


  const data = GALLERY_DATA[project.id] || { sections: [] };
  const panelCount = data.sections.length;

  useEffect(() => { setVisible(true); }, []);

  /* ── DESKTOP: scroll hijack via RAF + translateX/Y ── */
  useEffect(() => {
    if (!visible || isMobile) return;

    const wrap = wrapRef.current;
    const hero = heroRef.current;
    const strip = stripRef.current;
    if (!wrap || !hero || !strip) return;

    // Lock page scroll — we drive everything ourselves
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    // vShift – kiek viršutinė dalis (piešinys + pavadinimas + informacija)
    // nuslenka aukštyn prieš pradedant versti nuotraukas į šoną.
    // Plačiame ekrane – visas jos aukštis, o skydelio turinys centruojamas.
    // Stačiame ekrane (planšetė, aukštas monitorius) nuotrauka negali didėti
    // (ribojama pločio), todėl visą ekraną užimantis skydelis paliktų didelius
    // tuščius tarpus viršuje ir apačioje. Tada (klasė gal-fit) viršutinė dalis
    // sumažinama tiek, kad viskas tilptų viename ekrane: viršutinis piešinys,
    // pavadinimas, informacija, nuotraukos iškart po jais ir apatinis
    // piešinys. Vertikalaus slinkimo nebelieka – iškart verčiamos nuotraukos.
    let vShift, maxHoriz, maxY;
    const measure = () => {
      const vh = window.innerHeight;
      // Natūralūs matmenys – be gal-fit
      wrap.classList.remove('gal-fit');
      const heroH = hero.offsetHeight;
      const title = hero.querySelector('h1');
      const heroContentH = title
        ? hero.getBoundingClientRect().bottom - title.getBoundingClientRect().top
        : heroH;
      const contentH = Math.max(0, ...[...strip.querySelectorAll('.gal-panel-inner-tablet')]
        .map(el => el.offsetHeight));
      const fitTop = parseFloat(getComputedStyle(wrap).getPropertyValue('--gal-fit-top')) || 88;
      const fitBottom = 40;
      // Kiek vietos lieka viršutinei daliai virš nuotraukų
      const room = Math.floor(vh - (fitTop + contentH + fitBottom));
      // 72px – vieta „atgal“ rodyklei virš pavadinimo
      const fit = room >= heroContentH + 72;
      if (fit) {
        wrap.style.setProperty('--gal-hero-fit', `${room}px`);
        wrap.classList.add('gal-fit');
      }
      vShift = fit ? 0 : heroH;
      maxHoriz = (panelCount - 1) * window.innerWidth; // max translateX for strip
      maxY = vShift + maxHoriz;                        // total fake scroll distance
    };
    measure();
    // Šriftams įsikėlus aukščiai gali pasikeisti – perskaičiuojame
    document.fonts?.ready.then(() => { if (wrapRef.current) onResize(); });
    // Pakeitus lango dydį (ar pasukus planšetę) – perskaičiuojame atstumus
    const onResize = () => {
      const p = maxY ? s.targetY / maxY : 0;
      measure();
      s.targetY = s.currentY = p * maxY;
    };

    const s = stateRef.current;
    s.targetY = 0;
    s.currentY = 0;

    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

    const tick = () => {
      // Smooth ease toward target
      s.currentY += (s.targetY - s.currentY) * 0.1;

      const progress = clamp(s.currentY / maxY, 0, 1);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (s.currentY < vShift) {
        // ── Vertical phase: move scroller UP
        wrap.style.transform = `translate3d(0, ${-s.currentY}px, 0)`;
        strip.style.transform = 'translate3d(0, 0, 0)';
      } else {
        // ── Horizontal phase: lock scroller at vShift, move strip sideways
        wrap.style.transform = `translate3d(0, ${-vShift}px, 0)`;
        const hx = clamp(s.currentY - vShift, 0, maxHoriz);
        strip.style.transform = `translate3d(${-hx}px, 0, 0)`;

        // Pass horizontal offset to panels for parallax
        strip.setAttribute('data-hx', hx);

        if (!showHint) setShowHint(true);
      }

      s.raf = requestAnimationFrame(tick);
    };


    const onWheel = (e) => {
      e.preventDefault();
      // Combine Y and X deltas for trackpad support
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      s.targetY = clamp(s.targetY + delta, 0, maxY);
    };


    // Liečiami ekranai (planšetės, liečiami nešiojamieji) – braukimas pirštu
    let lastTouch = null;
    const onTouchStart = (e) => {
      const t = e.touches[0];
      lastTouch = { x: t.clientX, y: t.clientY };
    };
    const onTouchMove = (e) => {
      if (!lastTouch) return;
      e.preventDefault();
      const t = e.touches[0];
      const dx = lastTouch.x - t.clientX;
      const dy = lastTouch.y - t.clientY;
      lastTouch = { x: t.clientX, y: t.clientY };
      const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      s.targetY = clamp(s.targetY + delta * 1.6, 0, maxY);
    };
    const onTouchEnd = () => { lastTouch = null; };

    // Klaviatūra – rodyklės, PageUp/PageDown, tarpas, Home/End, Escape
    const onKey = (e) => {
      const step = window.innerHeight * 0.9;
      const map = {
        ArrowDown: 120, ArrowRight: 120, ArrowUp: -120, ArrowLeft: -120,
        PageDown: step, PageUp: -step, ' ': e.shiftKey ? -step : step,
      };
      if (e.key === 'Escape') { onBack(); return; }
      if (e.key === 'Home') { s.targetY = 0; e.preventDefault(); return; }
      if (e.key === 'End') { s.targetY = maxY; e.preventDefault(); return; }
      if (map[e.key] == null) return;
      e.preventDefault();
      s.targetY = clamp(s.targetY + map[e.key], 0, maxY);
    };

    s.raf = requestAnimationFrame(tick);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(s.raf);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (wrap) wrap.style.transform = '';
      if (strip) strip.style.transform = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, isMobile, panelCount]);

  /* ── MOBILE: Native horizontal scroll with snap ── */
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip || !isMobile) return;

    // Show scroll hint initially
    setShowHint(true);

    const onScroll = () => {
      const maxScroll = strip.scrollWidth - strip.clientWidth;
      const progress = maxScroll > 0 ? strip.scrollLeft / maxScroll : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      // Hide hint once user starts scrolling
      if (progress > 0.05) {
        setShowHint(false);
      }
    };

    strip.addEventListener('scroll', onScroll, { passive: true });
    // Initialize progress bar
    onScroll();

    // Pelės ratukas / jutiklinis kilimėlis siaurame lange: pirmiausia
    // slenka puslapis žemyn, o kai nuotraukos jau matomos – ratukas verčia
    // nuotraukas į šoną (telefone nuotraukos verčiamos braukiant į šoną)
    const page = pageRef.current;
    let lockUntil = 0;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // horizontalus – natūraliai
      const atBottom = page.scrollTop + page.clientHeight >= page.scrollHeight - 2;
      const maxScroll = strip.scrollWidth - strip.clientWidth;
      const dir = e.deltaY > 0 ? 1 : -1;
      const canMove = dir > 0 ? strip.scrollLeft < maxScroll - 2 : strip.scrollLeft > 2;
      if (!atBottom || !canMove) return; // leidžiame slinkti puslapiui
      e.preventDefault();
      const now = Date.now();
      if (now < lockUntil) return;
      lockUntil = now + 450;
      strip.scrollBy({ left: dir * strip.clientWidth, behavior: 'smooth' });
    };
    page?.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      strip.removeEventListener('scroll', onScroll);
      page?.removeEventListener('wheel', onWheel);
    };
  }, [visible, isMobile]);


  /* ── MOBILE LAYOUT ── */
  if (isMobile) {
    return (
      <>
        <div
          ref={pageRef}
          className={`gal-page ${visible ? 'gal-page--vis' : ''}`}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            overflowY: 'auto',
            overflowX: 'hidden',
            background: 'linear-gradient(to bottom, #260801 80%, #59220E 100%)',
          }}
        >
          <div style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
          }}>
            {/* ── MobilePlasma3.1: hero image — fits fully, no crop ── */}
            <div style={{
              position: 'relative',
              width: '100%',
              flexShrink: 0,
            }}>
              <img
                src={MobilePlasmaBg}
                alt=""
                style={{
                  display: 'block',
                  // Kairėje 20px tarpas – lygiai su pavadinimu ir kitais
                  // elementais, kad piešinys neprisiliestų prie ekrano krašto
                  marginLeft: 20,
                  width: 'calc(100% - 20px)',
                  height: 'auto',
                  maxHeight: '60vh',
                  objectFit: 'contain',
                  objectPosition: 'top right',
                  pointerEvents: 'none',
                }}
              />
              {/* Back button overlaid on Plasma */}
              <button
                className="gal-back-v"
                onClick={onBack}
                style={{ position: 'absolute', top: 16, left: 16, zIndex: 20 }}
              >
                <img src={ArrowSvg} alt={t.back} style={{ width: 36, height: 36, transform: 'scaleX(-1)' }} />
              </button>
              {/* Red top line */}
              <div style={{
                position: 'absolute',
                top: 64,
                left: 0,
                right: 0,
                height: 0,
                borderTop: 'var(--red-line)',
                zIndex: 10,
              }} />
            </div>

            {/* ── Info block: title + two red lines + stats ── */}
            <div style={{
              flexShrink: 0,
              padding: '4px 20px 0',
              position: 'relative',
              zIndex: 10,
            }}>
              <h1 style={{
                fontFamily: 'var(--ff-mono)',
                fontSize: '2.55rem',
                fontWeight: 100,
                color: '#fff',
                margin: '0 0 12px 0',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}>
                {t.gallery}
              </h1>
              <div className="gal-red-line" />
              {/* Vienodi tarpai virš ir po informacija (tarp dviejų linijų) */}
              <ProjectInfo project={project} style={{ margin: '14px 0', paddingBottom: 0 }} />
              <div className="gal-red-line" />
            </div>

            {/* ── Horizontal scroll strip ── */}
            <div
              ref={stripRef}
              style={{
                flexShrink: 0,
                display: 'flex',
                overflowX: 'scroll',
                overflowY: 'hidden',
                scrollSnapType: 'x mandatory',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
                position: 'relative',
                zIndex: 1,
                minHeight: 280,
                // Mažas tarpas po rodyklėmis – kad puslapio apačioje neliktų tuščios vietos
                paddingBottom: 6,
              }}
            >
              <style>{`.gal-mobile-strip-inner::-webkit-scrollbar { display: none; }`}</style>
              {data.sections.map((section, si) => (
                <MobilePanel
                  key={si}
                  section={section}
                  si={si}
                  total={panelCount}
                  onNav={(dir) => stripRef.current?.scrollBy({
                    left: dir * stripRef.current.clientWidth,
                    behavior: 'smooth',
                  })}
                />
              ))}
            </div>

            {/* ── Plasma3.2: apačioje kairėje už nuotraukų – toks pat piešinys
                kaip kompiuterio galerijoje ir telefono projekto puslapyje ── */}
            <div style={{ marginTop: 'auto', position: 'relative', width: '100%', height: 0, zIndex: 0 }}>
              <img
                src={PlasmaCorner}
                alt=""
                className="project-plasma-bottom"
              />
            </div>

            <div style={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              width: '100%',
              height: 3,
              background: 'rgba(216, 72, 32, 0.1)',
              zIndex: 400,
            }}>
              <div
                ref={progressRef}
                style={{
                  width: '100%',
                  height: '100%',
                  background: '#bf360f',
                  transformOrigin: 'left',
                  transform: 'scaleX(0)',
                  willChange: 'transform',
                }}
              />
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* FIXED BACKGROUND & GRADIENT CONTAINER — DESKTOP */}
      <div className={`gal-page ${visible ? 'gal-page--vis' : ''}`} style={{
        position: 'fixed',
        inset: 0,
        zIndex: 300,
        overflow: 'hidden',
        background: 'linear-gradient(to bottom, #260801 80%, #59220E 100%)',
      }}>
        {/* Back button — fixed, always top-left regardless of scroll */}
        <button className="gal-back-v gal-back-fixed" onClick={onBack}>
          <img src={ArrowSvg} alt={t.back} style={{ width: 36, height: 36, transform: 'scaleX(-1)' }} />
        </button>

        {/* SCROLLER WRAPPER — only translates its content */}
        <div
          ref={wrapRef}
          style={{
            width: '100%',
            willChange: 'transform',
          }}
        >
          {/* ── HERO + STATS ── */}
          <div ref={heroRef} className="gal-hero-wrap-tablet" style={{ position: 'relative', zIndex: 10 }}>
            {/* Plasma3.1 – viršuje dešinėje (kaip makete); priklauso viršutinei
                daliai, todėl kartu su ja nuslenka aukštyn ir atlaisvina vietą
                apatiniam piešiniui prie nuotraukų */}
            <img
              src={PlasmaBg}
              alt=""
              className="gal-plasma-top"
              style={{
                position: 'absolute',
                top: 0, right: 0,
                width: '60%', height: '100%',
                objectFit: 'contain',
                objectPosition: 'right top',
                pointerEvents: 'none',
                zIndex: -1,
              }}
            />
            <div className="gal-hero-v">
              <h1 className="gal-hero-title-v" style={{ fontFamily: 'var(--ff-mono)', letterSpacing: '0.04em' }}>
                {t.gallery}
              </h1>
            </div>

            <div className="gal-stats-lines-wrap">
              <div className="gal-red-line" />
              <ProjectInfo project={project} style={{ margin: '20px 0', paddingBottom: 0 }} />
              <div className="gal-red-line" />
            </div>
          </div>

          {/* ── HORIZONTAL STRIP ── */}
          <div style={{ position: 'relative' }}>
            {/* Plasma3.2 – apatiniame kairiajame kampe už nuotraukų (kaip makete);
                nejuda į šoną kartu su nuotraukomis */}
            <img
              src={PlasmaCorner}
              alt=""
              aria-hidden="true"
              className="gal-plasma-corner"
              style={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: 'min(60vw, 971px)',
                height: 'auto',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
            <div
              ref={stripRef}
              style={{
                display: 'flex',
                width: `${panelCount * 100}vw`,
                height: '100vh',
                overflow: 'hidden',
                willChange: 'transform',
                position: 'relative',
                zIndex: 1,
              }}
            >
              {data.sections.map((section, si) => (
                <Panel
                  key={si}
                  section={section}
                  si={si}
                  total={panelCount}
                  isMobile={false}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint — only desktop */}
      {!isMobile && <ScrollHint visible={showHint} />}

      {/* Progress Bar — Desktop + Tablet */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        height: 3,
        background: 'rgba(216, 72, 32, 0.1)',
        zIndex: 400,
      }}>
        <div
          ref={progressRef}
          style={{
            height: '100%',
            width: '100%',
            background: 'var(--red)',
            transformOrigin: 'left',
            transform: 'scaleX(0)',
            willChange: 'transform',
          }}
        />
      </div>
    </>

  );
}