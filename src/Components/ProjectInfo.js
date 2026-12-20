import { useLayoutEffect, useRef } from 'react';
import { useLang } from '../i18n';

// Projekto informacija. Rodoma projekto puslapyje ir galerijoje.
// Dvi grupės:
//   1) trumpi faktai – žanras, metai, lygiai, projektas (savarankiškas /
//      komandinis): vienoje eilutėje, atskirti plonomis raudonomis linijomis;
//   2) rolė ir įrankiai – ilgesnės reikšmės: po horizontalia linija, kiekviena
//      savo eilutėje (pavadinimas kairėje, reikšmė dešinėje).
// Plačiame ekrane (≥1200px) visi laukai – vienoje eilutėje (CSS).
// Laukas nerodomas, jei projekto duomenyse jo nėra
// (kind – tipas, pvz. „WEB PLATFORMA“; naudojamas vietoj žanro ne žaidimams)
const MAIN = ['kind', 'genre', 'year', 'levels', 'team'];
const EXTRA = ['role', 'tools'];

// Trumpi faktai turi tilpti vienoje eilutėje: jei netelpa, šriftas mažinamas
// nuo BASE_FS iki MIN_FS. Jei netelpa ir tada – paliekamas įprastas dydis,
// o laukai keliasi į kitą eilutę (mažesnis tekstas būtų sunkiai įskaitomas)
const BASE_FS = 15;
const MIN_FS = 12;

function fitsOneLine(el) {
  const items = el.children;
  if (items.length < 2) return true;
  const top = items[0].offsetTop;
  return Array.from(items).every(item => item.offsetTop === top);
}

function fitFont(el) {
  for (let fs = BASE_FS; fs >= MIN_FS; fs -= 0.5) {
    el.style.setProperty('--info-fs', `${fs}px`);
    if (fitsOneLine(el)) return;
  }
  el.style.removeProperty('--info-fs');
}

function Item({ label, value }) {
  return (
    <div className="project-info-item">
      <span className="project-info-label">{label}</span>
      <span className="project-info-val">{value}</span>
    </div>
  );
}

export default function ProjectInfo({ project, className = '', style }) {
  const { t } = useLang();
  const mainRef = useRef(null);
  const main = MAIN.filter(key => project[key]);
  const extra = EXTRA.filter(key => project[key]);
  const signature = main.map(key => `${t[key]}:${project[key]}`).join('|');

  useLayoutEffect(() => {
    const el = mainRef.current;
    if (!el) return undefined;
    let lastWidth = -1;
    const refit = () => {
      const width = el.clientWidth;
      if (width === lastWidth) return; // aukščio pokyčiai (pačio šrifto) nesvarbūs
      lastWidth = width;
      fitFont(el);
    };
    refit();
    // Šriftai gali įsikelti vėliau – tada pločiai pasikeičia
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) { lastWidth = -1; refit(); } });
    // Perskaičiuojama kitame kadre, ne pačiame ResizeObserver kvietime –
    // kitaip naršyklė praneša „ResizeObserver loop“ klaidą
    let frame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(refit);
    });
    ro.observe(el);
    return () => { alive = false; cancelAnimationFrame(frame); ro.disconnect(); };
  }, [signature]);

  return (
    <div className={`project-info-grid ${className}`} style={style}>
      <div className="project-info-main" ref={mainRef}>
        {main.map(key => <Item key={key} label={t[key]} value={project[key]} />)}
      </div>
      {extra.length > 0 && (
        <div className="project-info-extra">
          {extra.map(key => <Item key={key} label={t[key]} value={project[key]} />)}
        </div>
      )}
    </div>
  );
}
