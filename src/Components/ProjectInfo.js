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
  const main = MAIN.filter(key => project[key]);
  const extra = EXTRA.filter(key => project[key]);
  return (
    <div className={`project-info-grid ${className}`} style={style}>
      <div className="project-info-main">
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
