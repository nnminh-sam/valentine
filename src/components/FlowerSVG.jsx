const ROUND_OUTER_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const ROUND_INNER_ANGLES = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
const DAISY_COUNT = 14;
const TULIP_COUNT = 6;
const STAR_COUNT = 8;

// part: 'full' | 'bloom' | 'stem'
const FlowerSVG = ({ petalColor, petalColorInner, centerColor, stemLength = 200, shape = 'round', part = 'full' }) => {
  const sz = 62;
  const halfSz = sz / 2;
  const svgW = sz * 1.55;
  const svgH = halfSz + stemLength;
  const halfSvgW = svgW / 2;
  const leafY = stemLength * 0.52;
  const leafCx = -sz * 0.22;
  const centerR = sz * 0.175;

  const renderPetals = () => {
    if (shape === 'daisy') {
      const rx = sz * 0.065;
      const ry = sz * 0.36;
      const off = sz * 0.26;
      return Array.from({ length: DAISY_COUNT }, (_, i) => (
        <ellipse
          key={`d-${i}`}
          cx={0} cy={-off}
          rx={rx} ry={ry}
          fill={petalColor}
          transform={`rotate(${i * (360 / DAISY_COUNT)})`}
          opacity={0.92}
        />
      ));
    }

    if (shape === 'tulip') {
      const rx = sz * 0.24;
      const ry = sz * 0.32;
      const off = sz * 0.16;
      const d = `M 0 ${ry} C ${rx * 1.8} ${ry * 0.6},${rx * 1.8} ${-ry * 0.6},0 ${-ry} C ${-rx * 1.8} ${-ry * 0.6},${-rx * 1.8} ${ry * 0.6},0 ${ry}`;
      return Array.from({ length: TULIP_COUNT }, (_, i) => (
        <g key={`t-${i}`} transform={`rotate(${i * (360 / TULIP_COUNT)}) translate(0,${-off})`}>
          <path
            d={d}
            fill={i % 2 === 0 ? petalColor : (petalColorInner || petalColor)}
            opacity={0.88}
          />
        </g>
      ));
    }

    if (shape === 'star') {
      const rx = sz * 0.11;
      const ry = sz * 0.33;
      const off = sz * 0.20;
      const d = `M 0 ${ry * 0.3} Q ${rx * 1.2} 0 0 ${-ry} Q ${-rx * 1.2} 0 0 ${ry * 0.3}`;
      return Array.from({ length: STAR_COUNT }, (_, i) => (
        <g key={`s-${i}`} transform={`rotate(${i * (360 / STAR_COUNT)}) translate(0,${-off})`}>
          <path
            d={d}
            fill={i % 2 === 0 ? petalColor : (petalColorInner || petalColor)}
            opacity={0.92}
          />
        </g>
      ));
    }

    // Default: round (original)
    const outerRx = sz * 0.135;
    const outerRy = sz * 0.30;
    const outerOff = sz * 0.25;
    const innerRx = sz * 0.105;
    const innerRy = sz * 0.22;
    const innerOff = sz * 0.185;
    return (
      <>
        {ROUND_OUTER_ANGLES.map(a => (
          <ellipse
            key={`op-${a}`}
            cx={0} cy={-outerOff}
            rx={outerRx} ry={outerRy}
            fill={petalColor}
            transform={`rotate(${a})`}
            opacity={0.93}
          />
        ))}
        {ROUND_INNER_ANGLES.map(a => (
          <ellipse
            key={`ip-${a}`}
            cx={0} cy={-innerOff}
            rx={innerRx} ry={innerRy}
            fill={petalColorInner || petalColor}
            transform={`rotate(${a})`}
            opacity={0.78}
          />
        ))}
      </>
    );
  };

  return (
    <svg
      width={svgW}
      height={svgH}
      viewBox={`${-halfSvgW} ${-halfSz} ${svgW} ${halfSz + stemLength}`}
      style={{ display: 'block', overflow: 'visible' }}
    >
      {part !== 'stem' && renderPetals()}

      {/* Center */}
      {part !== 'stem' && (
        <>
          <circle cx={0} cy={0} r={centerR} fill={centerColor} />
          <circle
            cx={-centerR * 0.3}
            cy={-centerR * 0.3}
            r={centerR * 0.38}
            fill="rgba(255,255,255,0.45)"
          />
        </>
      )}

      {/* Stem – gentle S-curve */}
      {part !== 'bloom' && (
        <path
          d={`M 0 0 C 5 ${stemLength * 0.28} -5 ${stemLength * 0.62} 0 ${stemLength}`}
          stroke="#4CAF50"
          strokeWidth={4.5}
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* Leaf */}
      {part !== 'bloom' && (
        <ellipse
          cx={leafCx} cy={leafY}
          rx={sz * 0.24} ry={sz * 0.1}
          fill="#43A047"
          transform={`rotate(-32, ${leafCx}, ${leafY})`}
        />
      )}
    </svg>
  );
};

export default FlowerSVG;
