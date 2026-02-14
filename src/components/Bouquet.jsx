import FlowerSVG from './FlowerSVG';
import Letter from './Letter';
import { flowers } from '../data/flowers';

// FlowerSVG is sz=62, svgW = sz*1.55 = 96.1 → half = 48.05
const HALF_SVG_W = 48;

const n = flowers.length;
const centerIdx = Math.floor(n / 2);
// center = 1 (back), outer = centerIdx+1 (front)
const depth = (i) => 1 + Math.abs(i - centerIdx);

const stemStyle = (flower, i) => ({
  position: 'absolute',
  left: '50%',
  marginLeft: `-${HALF_SVG_W}px`,
  bottom: 0,
  transformOrigin: 'bottom center',
  transform: `rotate(${flower.angle}deg)`,
  zIndex: depth(i),           // stems: 1..centerIdx+1
  pointerEvents: 'none',
});

const bloomStyle = (flower, i) => ({
  left: '50%',
  marginLeft: `-${HALF_SVG_W}px`,
  bottom: 0,
  transformOrigin: 'bottom center',
  transform: `rotate(${flower.angle}deg)`,
  zIndex: n + depth(i),       // blooms: n+1..n+centerIdx+1 — always above all stems
});

const Bouquet = ({ onFlowerClick, onLetterClick }) => (
  <div className="bouquet">
    <div className="flowers-stage">
      {/* Letter tucked in the middle */}
      <div className="letter-holder">
        <Letter onClick={onLetterClick} />
      </div>

      {/* Pass 1 – stems only (non-interactive, behind all blooms) */}
      {flowers.map((flower, i) => (
        <div key={`stem-${flower.id}`} style={stemStyle(flower, i)}>
          <FlowerSVG
            petalColor={flower.petalColor}
            petalColorInner={flower.petalColorInner}
            centerColor={flower.centerColor}
            stemLength={flower.stemLength}
            shape={flower.shape}
            part="stem"
          />
        </div>
      ))}

      {/* Pass 2 – blooms only (clickable, in front of all stems) */}
      {flowers.map((flower, i) => (
        <button
          key={`bloom-${flower.id}`}
          className="flower-wrapper"
          style={bloomStyle(flower, i)}
          onClick={() => onFlowerClick(flower)}
          aria-label={`Flower ${flower.id} – click for a note`}
        >
          <FlowerSVG
            petalColor={flower.petalColor}
            petalColorInner={flower.petalColorInner}
            centerColor={flower.centerColor}
            stemLength={flower.stemLength}
            shape={flower.shape}
            part="bloom"
          />
        </button>
      ))}
    </div>

    {/* Ribbon base */}
    <div className="ribbon-base">
      <svg width="90" height="72" viewBox="0 0 90 72" xmlns="http://www.w3.org/2000/svg">
        {/* Stems wrap */}
        <rect x="38" y="0" width="14" height="72" rx="4" fill="#C41E3A" />

        {/* Left bow loop */}
        <ellipse cx="24" cy="22" rx="20" ry="13" fill="#C41E3A" transform="rotate(-25,24,22)" />
        <ellipse cx="24" cy="22" rx="14" ry="8" fill="#E02040" transform="rotate(-25,24,22)" opacity="0.6" />

        {/* Right bow loop */}
        <ellipse cx="66" cy="22" rx="20" ry="13" fill="#C41E3A" transform="rotate(25,66,22)" />
        <ellipse cx="66" cy="22" rx="14" ry="8" fill="#E02040" transform="rotate(25,66,22)" opacity="0.6" />

        {/* Center knot */}
        <ellipse cx="45" cy="26" rx="9" ry="9" fill="#9B1020" />
        <ellipse cx="45" cy="26" rx="5" ry="5" fill="#C41E3A" opacity="0.7" />
      </svg>
    </div>
  </div>
);

export default Bouquet;
