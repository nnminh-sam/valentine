// Heart path centered at (0,0), radius ~14
const HEART_PATH =
  'M 0 -4 C 0 -9 6.5 -12 9 -7 C 13 -1 7 7 0 15 C -7 7 -13 -1 -9 -7 C -6.5 -12 0 -9 0 -4 Z';

const NoteIllustration = ({ color, id }) => {
  const gradId = `grad-${id}`;
  const hearts = [
    [30, 35, 1.4, 0.65],
    [165, 40, 1.1, 0.55],
    [55, 115, 0.9, 0.5],
    [152, 110, 1.2, 0.6],
    [170, 80, 0.8, 0.45],
    [22, 88, 1.0, 0.5],
  ];

  return (
    <svg
      viewBox="0 0 200 145"
      xmlns="http://www.w3.org/2000/svg"
      className="note-illustration"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="200" height="145" fill={`url(#${gradId})`} rx="10" />

      {/* Large center heart */}
      <g transform="translate(100,68) scale(3.2)">
        <path d={HEART_PATH} fill={color} opacity="0.88" />
      </g>

      {/* Smaller decorative hearts */}
      {hearts.map(([x, y, scale, opacity], i) => (
        <g key={i} transform={`translate(${x},${y}) scale(${scale})`}>
          <path d={HEART_PATH} fill={color} opacity={opacity} />
        </g>
      ))}

      {/* Gold sparkles */}
      {[[100, 14], [18, 58], [182, 58], [100, 134], [160, 22], [40, 120]].map(
        ([x, y], i) => (
          <text
            key={i}
            x={x} y={y}
            fontSize="11"
            fill="#FFD700"
            textAnchor="middle"
            dominantBaseline="middle"
            opacity="0.75"
          >
            ✦
          </text>
        ),
      )}
    </svg>
  );
};

const NoteModal = ({ flower, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="note-card" onClick={e => e.stopPropagation()}>
      <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
      <NoteIllustration color={flower.petalColor} id={flower.id} />
      <div className="note-body">
        <p className="note-text">{flower.note}</p>
      </div>
    </div>
  </div>
);

export default NoteModal;
