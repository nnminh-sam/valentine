import { useEffect, useState } from 'react';
import { letterContent } from '../data/flowers';

const LetterModal = ({ onClose }) => {
  const [revealed, setRevealed] = useState(false);

  // Let envelope "open" briefly before showing text
  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`letter-card ${revealed ? 'letter-revealed' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose} aria-label="Close">×</button>

        {/* Decorative envelope header */}
        <div className="letter-header">
          <svg width="80" height="58" viewBox="0 0 80 58" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="78" height="56" rx="4" fill="#FFF5F7" stroke="#FFB6C1" strokeWidth="1.5" />
            <polygon points="1,1 40,30 79,1" fill="#FF99B3" />
            <polygon points="1,57 79,57 40,30" fill="#FFCCD6" opacity="0.8" />
            <polygon points="1,1 1,57 40,30" fill="#FFB6C1" opacity="0.7" />
            <polygon points="79,1 79,57 40,30" fill="#FFB6C1" opacity="0.7" />
            {/* Heart seal */}
            <path
              d="M40 22 C40 22 36 17 33 19 C30 21 30 25.5 40 33 C50 25.5 50 21 47 19 C44 17 40 22 40 22 Z"
              fill="#C41E3A"
            />
          </svg>
          <h2 className="letter-title">A Letter For You</h2>
        </div>

        <div className="letter-divider">
          <span>💕</span>
        </div>

        <div className="letter-scroll">
          <p className="letter-text">{letterContent}</p>
        </div>

        <div className="letter-footer">
          <span className="letter-footer-hearts">✦ 💕 ✦</span>
        </div>
      </div>
    </div>
  );
};

export default LetterModal;
