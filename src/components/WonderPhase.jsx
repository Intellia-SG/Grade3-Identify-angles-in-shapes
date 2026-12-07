import React, { useState, useEffect } from 'react';
import Button from './shared/Button';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { narrate, stopNarration, sounds, speak } from '../utils/audio';
import { wonderNarration } from '../utils/narration';

export default function WonderPhase({ onNext, audioEnabled }) {
  const [revealed, setRevealed] = useState(false);
  const [selectedCorner, setSelectedCorner] = useState(null);

  useEffect(() => {
    // Play wonder narration
    const timer = setTimeout(() => {
      narrate(wonderNarration(), audioEnabled);
    }, 600);

    return () => {
      clearTimeout(timer);
      stopNarration();
    };
  }, [audioEnabled]);

  const handleReveal = () => {
    if (!revealed) {
      sounds.ching();
      setRevealed(true);
    }
  };

  const corners = [
    { id: 'top', name: 'Top Corner', desc: 'Narrow corner — smaller than a right angle!', pos: [100, 20], color: 'var(--gold-light)' },
    { id: 'right', name: 'Right Corner', desc: 'Wide corner — greater than a right angle!', pos: [170, 80], color: 'var(--coral)' },
    { id: 'bottom', name: 'Bottom Corner', desc: 'Narrow corner — smaller than a right angle!', pos: [100, 180], color: 'var(--gold-light)' },
    { id: 'left', name: 'Left Corner', desc: 'Wide corner — greater than a right angle!', pos: [30, 80], color: 'var(--coral)' }
  ];

  const handleCornerClick = (corner) => {
    sounds.click();
    setSelectedCorner(corner);
    speak(corner.desc, audioEnabled);
  };

  return (
    <div className="wonder-phase">
      <div className="wonder-particles" />

      <div className="wonder-content">
        {/* Step 1: Big Question Mark */}
        <div 
          className={`wonder-qmark ${revealed ? '' : 'revealed'}`} 
          onClick={handleReveal}
          style={{ cursor: revealed ? 'default' : 'pointer' }}
        >
          <div className="wonder-qmark-glow" />
          <HelpCircle className="wonder-qmark-icon" size={60} color="#ffffff" />
        </div>

        {!revealed && (
          <button
            type="button"
            className="wonder-click-here"
            onClick={handleReveal}
          >
            Click here
          </button>
        )}

        {/* Step 2: Mascot & Bubble */}
        <div className={`wonder-mascot ${revealed ? 'visible' : ''}`}>
          <div className="mascot-container">
            <div className="mascot thinking">🐱</div>
            <div className="speech-bubble wonder-bubble">
              {!revealed ? (
                "Tap the mystery circle to see what we are building today!"
              ) : (
                "Look at this kite! The lines meet at corners to form angles. Tap each corner to explore them!"
              )}
            </div>
          </div>
        </div>

        {/* Step 3: Interactive SVG Kite */}
        {revealed && (
          <div className="wonder-question-card visible" style={{ width: '100%', maxWidth: '440px', padding: '16px' }}>
            <div style={{ position: 'relative', width: '220px', height: '260px', margin: '0 auto' }}>
              <svg viewBox="0 0 200 240" style={{ width: '100%', height: '100%' }}>
                {/* Kite string/tail */}
                <path 
                  d="M 100 180 Q 90 205 110 220 T 95 240" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.4)" 
                  strokeWidth="2.5" 
                  strokeDasharray="4 2"
                />
                
                {/* Small ribbon bows on tail */}
                <path d="M 96 200 L 104 204 M 104 200 L 96 204" stroke="var(--gold)" strokeWidth="3" />
                <path d="M 106 220 L 114 224 M 114 220 L 106 224" stroke="var(--coral)" strokeWidth="3" />
                
                {/* Kite main cross spars */}
                <line x1="30" y1="80" x2="170" y2="80" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <line x1="100" y1="20" x2="100" y2="180" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

                {/* Kite polygon */}
                <polygon 
                  points="100,20 170,80 100,180 30,80" 
                  fill="rgba(99, 102, 241, 0.15)" 
                  stroke="var(--purple-light)" 
                  strokeWidth="4.5"
                  style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))' }}
                />

                {/* Corner highlight overlays */}
                {selectedCorner && (
                  <circle 
                    cx={selectedCorner.pos[0]} 
                    cy={selectedCorner.pos[1]} 
                    r="15" 
                    fill="none" 
                    stroke={selectedCorner.color} 
                    strokeWidth="3.5" 
                    className="pulse" 
                  />
                )}

                {/* Interactive Hotspot buttons */}
                {corners.map(c => (
                  <circle
                    key={c.id}
                    cx={c.pos[0]}
                    cy={c.pos[1]}
                    r="12"
                    fill={selectedCorner?.id === c.id ? c.color : 'rgba(255,255,255,0.85)'}
                    stroke="var(--bg-dark)"
                    strokeWidth="2.5"
                    style={{ cursor: 'pointer', transition: '0.2s' }}
                    onClick={() => handleCornerClick(c)}
                  />
                ))}
              </svg>
            </div>

            {selectedCorner && (
              <div 
                style={{ 
                  marginTop: '16px', 
                  padding: '10px 14px', 
                  borderRadius: '12px', 
                  background: 'rgba(255,255,255,0.06)',
                  border: `1px solid ${selectedCorner.color}`,
                  textAlign: 'center',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: selectedCorner.color,
                  animation: 'fadeIn 0.3s ease'
                }}
              >
                {selectedCorner.desc}
              </div>
            )}
          </div>
        )}

        {/* Step 4: Continue button */}
        {revealed && (
          <Button 
            onClick={onNext} 
            variant="primary" 
            className={`btn-wonder visible`}
            style={{ width: '220px' }}
          >
            Meet Wei Ming <ArrowRight size={20} />
          </Button>
        )}
      </div>
    </div>
  );
}
