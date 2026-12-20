import Star from '../pictures/Zvaigzde.svg';


// Žaidimų kūrimas, programavimas (web), dizainas
const ITEMS = [
  'UNITY', 'C#', 'C++', 'BLENDER', 'MAYA',
  'JAVASCRIPT', 'REACT', 'PHP', 'MYSQL', 'HTML / CSS',
  'FIGMA', 'GIT', 'ADOBE SUITE'
];

// Greitis nepriklauso nuo elementų skaičiaus: ~4 s vienam elementui
const DURATION = `${ITEMS.length * 4}s`;

// Naudojame Zvaigzde SVG kaip separatorių
function StarSep() {
  return (
    <span className="marquee-sep" aria-hidden="true">
      <img src={Star} alt="" className="marquee-sep " />
    </span>
  );
}

export default function MarqueeStrip() {
  const all = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track" style={{ animationDuration: DURATION }}>
        {all.map((item, i) => (
          <span key={i} className="marquee-item-wrap">
            <span className="marquee-text">{item}</span>

            {/* Add SVG only if NOT the last item */}
            {i !== all.length - 1 && <StarSep />}
          </span>
        ))}
      </div>
    </div>
  );
}
