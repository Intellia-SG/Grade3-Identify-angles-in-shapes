import React, { useState, useEffect } from 'react';
import Card from './shared/Card';
import Button from './shared/Button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { narrate, stopNarration, sounds } from '../utils/audio';
import { getStoryNarration } from '../utils/narration';

export default function StoryPhase({ session, setSession, onNext, audioEnabled }) {
  const slideIndex = session.currentStorySlide;
  const [revealedText, setRevealedText] = useState(false);

  useEffect(() => {
    // Narrate when the slide index changes
    setRevealedText(false);
    const script = getStoryNarration(slideIndex);
    const audioQueue = narrate(script, audioEnabled);

    // Fade-in text slightly after narrative starts
    const timer = setTimeout(() => {
      setRevealedText(true);
    }, 200);

    return () => {
      clearTimeout(timer);
      audioQueue.cancel();
      stopNarration();
    };
  }, [slideIndex, audioEnabled]);

  const handleNext = () => {
    sounds.click();
    if (slideIndex < 7) {
      setSession(prev => ({ ...prev, currentStorySlide: slideIndex + 1 }));
    } else {
      onNext();
    }
  };

  const handlePrev = () => {
    sounds.click();
    if (slideIndex > 0) {
      setSession(prev => ({ ...prev, currentStorySlide: slideIndex - 1 }));
    }
  };

  const getStoryText = () => {
    const texts = [
      <><strong>Wei Ming</strong> is building a kite from paper shapes with her grandfather at the void deck.</>,
      <>Her grandfather shows her a <strong>right-angle tester</strong>. "We can use this corner of paper to check if any angle is a <strong>right angle</strong>!"</>,
      <>They test the <strong>square paper</strong>. All four corners match the <strong>right-angle tester</strong> exactly. A square has <strong>four right angles</strong>!</>,
      <>Next, they look at a <strong>rectangle</strong>. Its corners also match the <strong>right-angle tester</strong>. A rectangle has <strong>four right angles</strong> too!</>,
      <>Then, <strong>Wei Ming</strong> tests a <strong>right triangle</strong>. One corner matches the tester exactly. But the other two corners are <strong>smaller than a right angle</strong>!</>,
      <>Some shapes have corners that are wider. <strong>Wei Ming</strong> finds that the side corners of a kite are wider than the tester. These are <strong>greater than a right angle</strong>!</>,
      <>By using the <strong>tester</strong>, they can classify any corner as a <strong>right angle</strong>, an angle <strong>smaller than a right angle</strong>, or an angle <strong>greater than a right angle</strong>!</>,
      <>Now their kite is ready to fly high in the sky! <strong>Wei Ming</strong> is excited to spot more angles in shapes all around her!</>
    ];
    return texts[slideIndex];
  };

  const getStoryTitle = () => {
    const titles = [
      "A Fun Day at the Void Deck",
      "The Paper Right-Angle Tester",
      "Testing the Square Corner",
      "Testing the Rectangle Window",
      "Testing the Right Triangle",
      "Exploring Wider Corners",
      "Three Types of Angles",
      "Soaring High!"
    ];
    return titles[slideIndex];
  };

  return (
    <div className="story-phase">
      {/* Slide progress header */}
      <div className="story-progress">
        <div className="story-progress-bar">
          <div 
            className="story-progress-fill" 
            style={{ width: `${((slideIndex + 1) / 8) * 100}%` }} 
          />
        </div>
        <span className="story-progress-label">Panel {slideIndex + 1} of 8</span>
      </div>

      {/* Main card panel */}
      <Card className="story-card" style={{ padding: 0 }}>
        <div className="story-image-section">
          <img 
            src={`/a.${slideIndex + 1}.png`} 
            className="story-image" 
            alt={getStoryTitle()} 
          />
          <div className="story-image-overlay" />
        </div>

        <div className="story-text-section">
          <h2 className="story-title">{getStoryTitle()}</h2>
          <p className={`story-text ${revealedText ? 'revealed' : ''}`}>
            {getStoryText()}
          </p>

          <div className="story-mascot">
            <span style={{ fontSize: '1.8rem' }}>👴</span>
            <div 
              style={{ 
                fontSize: '0.85rem', 
                color: 'var(--text-secondary)', 
                fontStyle: 'italic',
                fontWeight: '600'
              }}
            >
              Wei Ming's Grandfather is narrating...
            </div>
          </div>
        </div>
      </Card>

      {/* Nav controls */}
      <div className="story-nav">
        <Button 
          onClick={handlePrev} 
          variant="outline" 
          className="btn-sm" 
          disabled={slideIndex === 0}
          style={{ visibility: slideIndex === 0 ? 'hidden' : 'visible' }}
        >
          <ArrowLeft size={16} /> Back
        </Button>

        <div className="story-dots">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div 
              key={idx} 
              className={`story-dot ${idx === slideIndex ? 'active' : ''} ${idx < slideIndex ? 'completed' : ''}`} 
            />
          ))}
        </div>

        <Button onClick={handleNext} variant="primary" className="btn-sm">
          {slideIndex === 7 ? "Let's Practice!" : "Next"} <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
