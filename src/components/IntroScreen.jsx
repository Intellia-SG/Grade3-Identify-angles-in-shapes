import React, { useEffect } from 'react';
import Card from './shared/Card';
import Button from './shared/Button';
import { Volume2, Play } from 'lucide-react';
import { narrate, stopNarration, sounds } from '../utils/audio';
import { introNarration } from '../utils/narration';

export default function IntroScreen({ onStart, audioEnabled, toggleAudio }) {
  useEffect(() => {
    // Play welcome narration when the intro screen mounts
    const timer = setTimeout(() => {
      narrate(introNarration(), audioEnabled);
    }, 600);

    return () => stopNarration();
  }, [audioEnabled]);

  const handleStart = () => {
    sounds.click();
    onStart();
  };

  return (
    <div className="intro-screen">
      
      <h1 className="intro-title" style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}>
        Identifying Angles <br />in Shapes
      </h1>
      
      <p className="intro-desc" style={{ marginTop: '16px', marginBottom: '24px' }}>
        Join Mei Ling and her grandfather to discover how lines meet to form corners. 
        Learn to spot right angles, smaller angles, and greater angles in everyday 2D shapes!
      </p>

      <Button onClick={handleStart} variant="primary" className="intro-start-btn btn-lg">
        <Play size={24} fill="#1a1a2e" /> Let's Go!
      </Button>

      <div className="intro-journey-map">
        <h3 className="intro-journey-title">Your 5-Step Learning Adventure</h3>
        <div className="intro-journey-steps">
          <div className="intro-journey-step">
            <div className="intro-journey-icon">❓</div>
            <div className="intro-journey-info">
              <div className="intro-journey-label">Wonder</div>
              <div className="intro-journey-desc">Find the perfect corners</div>
            </div>
          </div>
          <span className="intro-journey-arrow">➔</span>

          <div className="intro-journey-step">
            <div className="intro-journey-icon">📖</div>
            <div className="intro-journey-info">
              <div className="intro-journey-label">Story</div>
              <div className="intro-journey-desc">Kite Building Deck</div>
            </div>
          </div>
          <span className="intro-journey-arrow">➔</span>

          <div className="intro-journey-step">
            <div className="intro-journey-icon">🛠️</div>
            <div className="intro-journey-info">
              <div className="intro-journey-label">Simulate</div>
              <div className="intro-journey-desc">Angle sandbox testing</div>
            </div>
          </div>
          <span className="intro-journey-arrow">➔</span>

          <div className="intro-journey-step">
            <div className="intro-journey-icon">🎮</div>
            <div className="intro-journey-info">
              <div className="intro-journey-label">Play</div>
              <div className="intro-journey-desc">10-World challenge</div>
            </div>
          </div>
          <span className="intro-journey-arrow">➔</span>

          <div className="intro-journey-step">
            <div className="intro-journey-icon">📝</div>
            <div className="intro-journey-info">
              <div className="intro-journey-label">Reflect</div>
              <div className="intro-journey-desc">Check your mastery</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
