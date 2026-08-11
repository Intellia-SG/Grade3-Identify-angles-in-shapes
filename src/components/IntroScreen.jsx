import React from 'react';
import { Sparkles } from 'lucide-react';
import { stopNarration, sounds } from '../utils/audio';

export default function IntroScreen({ onStart, onSelectPhase }) {
  const handlePhaseClick = (phase) => {
    sounds.click();
    stopNarration();
    if (onSelectPhase) {
      onSelectPhase(phase);
    } else if (onStart) {
      onStart();
    }
  };

  return (
    <div className="intro-screen">
      {/* Top Grade Pill Badge */}
      <div className="home-top-badge">
        <Sparkles size={16} color="var(--gold)" /> Grade 3 Math
      </div>

      {/* Main Title */}
      <h1 className="home-hero-title">
        Identifying Angles
      </h1>
      
      {/* Subtitle */}
      <p className="home-hero-subtitle">
        Right Angles, Smaller Angles & Greater Angles!
      </p>

      {/* Description Glass Container */}
      <div className="home-desc-box">
        Let's master identifying right angles, smaller angles, and greater angles in shapes with <strong>Wei Ming</strong>! 📐
      </div>

      {/* 5 Feature Cards Grid */}
      <div className="home-cards-row">
        <div className="home-card-item" onClick={() => handlePhaseClick('wonder')}>
          <div className="home-card-icon">🧐</div>
          <div className="home-card-title">Wonder</div>
          <div className="home-card-sub">A math mystery!</div>
        </div>

        <div className="home-card-item" onClick={() => handlePhaseClick('story')}>
          <div className="home-card-icon">📖</div>
          <div className="home-card-title">Story</div>
          <div className="home-card-sub">Kite building deck</div>
        </div>

        <div className="home-card-item" onClick={() => handlePhaseClick('simulate')}>
          <div className="home-card-icon">🧪</div>
          <div className="home-card-title">Simulate</div>
          <div className="home-card-sub">3 Station Sandbox</div>
        </div>

        <div className="home-card-item" onClick={() => handlePhaseClick('play')}>
          <div className="home-card-icon">🎮</div>
          <div className="home-card-title">Practice</div>
          <div className="home-card-sub">100 challenges</div>
        </div>

        <div className="home-card-item" onClick={() => handlePhaseClick('reflect')}>
          <div className="home-card-icon">📓</div>
          <div className="home-card-title">Reflect</div>
          <div className="home-card-sub">Quiz & review</div>
        </div>
      </div>

      {/* Big Action Button */}
      <button onClick={() => handlePhaseClick('wonder')} className="home-journey-btn">
        🚀 Begin Your Journey!
      </button>

      {/* Bottom Feature Badges */}
      <div className="home-bottom-badges">
        <div className="home-badge">🎯 100 Questions</div>
        <div className="home-badge">📐 Angles in Shapes</div>
        <div className="home-badge">🏆 Badges & XP</div>
      </div>
    </div>
  );
}
