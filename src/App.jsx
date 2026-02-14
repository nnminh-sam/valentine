import { useState } from 'react';
import Bouquet from './components/Bouquet';
import NoteModal from './components/NoteModal';
import LetterModal from './components/LetterModal';
import './App.css';

const HEARTS = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  duration: `${3.5 + ((i * 0.65) % 3)}s`,
  delay: `-${(i * 0.9) % 5}s`,
  size: `${13 + (i * 9) % 18}px`,
}));

function App() {
  const [activeFlower, setActiveFlower] = useState(null);
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <div className="app">
      <div className="hearts-bg" aria-hidden="true">
        {HEARTS.map((h, i) => (
          <span
            key={i}
            className="heart-particle"
            style={{
              left: h.left,
              animationDuration: h.duration,
              animationDelay: h.delay,
              fontSize: h.size,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <header className="app-header">
        <h1 className="app-title">Happy Valentine's Day</h1>
        <p className="app-subtitle">✨ Tap a flower · open the letter ✨</p>
      </header>

      <main className="app-main">
        <Bouquet
          onFlowerClick={setActiveFlower}
          onLetterClick={() => setLetterOpen(true)}
        />
      </main>

      {activeFlower && (
        <NoteModal flower={activeFlower} onClose={() => setActiveFlower(null)} />
      )}
      {letterOpen && (
        <LetterModal onClose={() => setLetterOpen(false)} />
      )}
    </div>
  );
}

export default App;
