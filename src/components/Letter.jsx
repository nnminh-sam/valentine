const Letter = ({ onClick }) => (
  <button className="letter-btn" onClick={onClick} aria-label="Open the letter">
    <svg width="68" height="52" viewBox="0 0 68 52" xmlns="http://www.w3.org/2000/svg">
      {/* Envelope body */}
      <rect x="1" y="1" width="66" height="50" rx="4" fill="#FFF5F7" stroke="#FFB6C1" strokeWidth="1.5" />

      {/* Side folds */}
      <polygon points="1,1 34,28 1,51" fill="#FFCCD6" opacity="0.7" />
      <polygon points="67,1 34,28 67,51" fill="#FFCCD6" opacity="0.7" />

      {/* Bottom fold */}
      <polygon points="1,51 67,51 34,28" fill="#FFB6C1" opacity="0.8" />

      {/* Top flap (sealed, pointing down) */}
      <polygon points="1,1 67,1 34,28" fill="#FF99B3" />

      {/* Wax seal heart */}
      <path
        d="M34 20 C34 20 30 15 27 17 C24 19 24 23 34 30 C44 23 44 19 41 17 C38 15 34 20 34 20 Z"
        fill="#C41E3A"
      />
    </svg>
    <span className="letter-label">Open Me 💌</span>
  </button>
);

export default Letter;
