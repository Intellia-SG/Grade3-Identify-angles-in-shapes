import React, { useState, useEffect } from 'react';
import Card from './shared/Card';
import Button from './shared/Button';
import PopupModal from './shared/PopupModal';
import Confetti from './shared/Confetti';
import ShapeSVG from './simulation/ShapeSVG';
import { getShapeById } from '../data/shapes';
import { getQuestionsForWorld } from '../data/questionBank';
import { sounds, speak, stopNarration, narrate } from '../utils/audio';
import { worldIntros, worldCompletes, streakNarrations } from '../utils/narration';
import { ShieldAlert, Award, Heart, Flame, ChevronRight, Lock, Play, Volume2, Lightbulb } from 'lucide-react';

const WORLDS = [
  { name: 'Kite Corner', desc: 'Identify right angles in simple shapes', icon: '🪁', color: '#6366f1' },
  { name: 'Playground Path', desc: 'Spot right angles in everyday items', icon: '🛝', color: '#3b82f6' },
  { name: 'Void Deck Windows', desc: 'Identify smaller angles in shapes', icon: '🪟', color: '#10b981' },
  { name: 'Hawker Centre Tables', desc: 'Identify greater angles in shapes', icon: '🍜', color: '#f59e0b' },
  { name: 'Garden City Park', desc: 'Compare and rank angle sizes', icon: '🌳', color: '#ec4899' },
  { name: 'MRT Track Junction', desc: 'Spot angles in real-world infrastructure', icon: '🚆', color: '#8b5cf6' },
  { name: 'Rooftop Garden', desc: 'Classify and count all vertex angles', icon: '🪴', color: '#14b8a6' },
  { name: 'Marina Bay Bridge', desc: 'Angles in irregular shapes (medium)', icon: '🌉', color: '#f43f5e' },
  { name: 'Star Vista Mall', desc: 'Angles in complex polygons (hard)', icon: '🛍️', color: '#06b6d4' },
  { name: 'Angle Master Tower', desc: 'The ultimate mixed review exam', icon: '🗼', color: '#d946ef' }
];

export default function PlayPhase({ session, setSession, onNext, addXP, audioEnabled }) {
  const { playUnlockedWorld, playStarCounts } = session;

  // Active play states
  const [activeWorld, setActiveWorld] = useState(null); // null means showing World Map
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  
  // Game states per session level
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  
  // Current question states
  const [selectedOption, setSelectedOption] = useState(null);
  const [revealedCorrect, setRevealedCorrect] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState([]);
  const [activeModal, setActiveModal] = useState(null); // null | 'hint' | 'feedback_correct' | 'feedback_wrong'

  // Completion states
  const [levelState, setLevelState] = useState(null); // null | 'complete' | 'failed'
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Play audio intro when a world level opens
  useEffect(() => {
    if (activeWorld !== null) {
      stopNarration();
      const intro = worldIntros[activeWorld];
      if (intro) {
        setTimeout(() => narrate(intro, audioEnabled), 600);
      }
    }
  }, [activeWorld, audioEnabled]);

  // Auto-narrate current question text when question loads
  useEffect(() => {
    if (activeWorld !== null && questions.length > 0 && !levelState && questions[questionIndex]) {
      const q = questions[questionIndex];
      const timer = setTimeout(() => {
        speak(q.questionText, audioEnabled, 'question');
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [questionIndex, activeWorld, questions, levelState, audioEnabled]);

  const startWorldLevel = (worldIdx) => {
    sounds.click();
    const wQs = getQuestionsForWorld(worldIdx);
    const shuffledQs = wQs.sort(() => 0.5 - Math.random()).slice(0, 10);
    
    setQuestions(shuffledQs);
    setActiveWorld(worldIdx);
    setQuestionIndex(0);
    setHearts(3);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setSelectedOption(null);
    setRevealedCorrect(false);
    setWrongAttempts([]);
    setActiveModal(null);
    setLevelState(null);
    setShowConfetti(false);
  };

  const handleSpeakQuestion = () => {
    if (questions[questionIndex]) {
      speak(questions[questionIndex].questionText, audioEnabled, 'question');
    }
  };

  const handleOpenHint = () => {
    sounds.click();
    setActiveModal('hint');
    if (questions[questionIndex]) {
      speak(`Hint: ${questions[questionIndex].hint1}`, audioEnabled, 'instruction');
    }
  };

  const handleOptionClick = (option, optIdx) => {
    if (revealedCorrect) return; // already answered

    const currentQ = questions[questionIndex];
    const isCorrect = option === currentQ.correctAnswer;

    setSelectedOption(option);

    if (isCorrect) {
      sounds.correct();
      setRevealedCorrect(true);
      setScore(prev => prev + 1);
      
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);
      
      // Calculate XP
      let xpEarned = 10;
      if (newStreak > 0 && newStreak % 3 === 0) {
        xpEarned += 10;
        sounds.streak();
        setTimeout(() => {
          const streakScript = streakNarrations[newStreak] || [];
          narrate(streakScript, audioEnabled);
        }, 800);
      }
      addXP(xpEarned);

      // Trigger encouraging feedback modal
      setActiveModal('feedback_correct');
      speak("Excellent! That's correct!", audioEnabled, 'celebration');

    } else {
      sounds.wrong();
      setStreak(0);
      const nextH = hearts - 1;
      setHearts(nextH);
      setWrongAttempts(prev => [...prev, optIdx]);

      if (nextH <= 0) {
        // Out of hearts - reveal correct answer
        setRevealedCorrect(true);
        setTimeout(() => {
          setLevelState('failed');
          speak("Level failed. Let's return to the map and try again!", audioEnabled);
        }, 1200);
      } else {
        // Show wrong attempt feedback
        setActiveModal('feedback_wrong');
        speak(currentQ.hint1 || "That's not quite right. Take a close look and try again!", audioEnabled, 'encouragement');
      }
    }
  };

  const advanceQuestion = () => {
    setActiveModal(null);
    setSelectedOption(null);
    setRevealedCorrect(false);
    setWrongAttempts([]);

    if (questionIndex < 9) {
      setQuestionIndex(prev => prev + 1);
    } else {
      // Completed all 10 questions!
      const levelScore = score + (revealedCorrect ? 0 : 0);
      const finalStars = levelScore >= 10 ? 3 : levelScore >= 8 ? 2 : levelScore >= 6 ? 1 : 0;
      
      sounds.badge();
      setLevelState('complete');
      setShowConfetti(true);
      
      // Update persistent stars and unlocked worlds
      const updatedStars = [...playStarCounts];
      updatedStars[activeWorld] = Math.max(updatedStars[activeWorld] || 0, finalStars);
      
      let nextUnlocked = playUnlockedWorld;
      if (levelScore >= 6 && activeWorld === playUnlockedWorld && playUnlockedWorld < 9) {
        nextUnlocked = playUnlockedWorld + 1;
      }
      
      setSession(prev => ({
        ...prev,
        playStarCounts: updatedStars,
        playUnlockedWorld: nextUnlocked
      }));

      // Narrate level complete
      setTimeout(() => {
        const completeScript = worldCompletes[activeWorld] || [];
        narrate(completeScript, audioEnabled);
      }, 800);

      // Trigger Badge Modal if completing World 10
      if (activeWorld === 9 && levelScore >= 6) {
        setTimeout(() => {
          setShowBadgeModal(true);
        }, 1500);
      }
    }
  };

  const handleReturnToMap = () => {
    sounds.click();
    setActiveWorld(null);
    setLevelState(null);
    setShowConfetti(false);
  };

  const renderVisualArea = (currentQ) => {
    if (currentQ.visual === 'shape' && currentQ.shapeId) {
      const shape = getShapeById(currentQ.shapeId);
      return (
        <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
          <ShapeSVG shape={shape} scale={0.9} />
        </div>
      );
    }

    if (currentQ.visual === 'shape_highlight' && currentQ.shapeId) {
      const shape = getShapeById(currentQ.shapeId);
      return (
        <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
          <ShapeSVG 
            shape={shape} 
            highlightedVertexId={currentQ.highlightVertex}
            scale={0.9} 
          />
        </div>
      );
    }

    if (currentQ.visual === 'shape_compare' && currentQ.shapeIdA && currentQ.shapeIdB) {
      const shapeA = getShapeById(currentQ.shapeIdA);
      const shapeB = getShapeById(currentQ.shapeIdB);
      return (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: '8px 0' }}>
          <div style={{ textAlign: 'center' }}>
            <ShapeSVG shape={shapeA} scale={0.7} />
            <div style={{ fontSize: '0.75rem', fontWeight: 'bold', marginTop: '4px' }}>Shape A ({shapeA.name})</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <ShapeSVG shape={shapeB} scale={0.7} />
            <div style={{ fontSize: '0.75rem', fontWeight: 'bold', marginTop: '4px' }}>Shape B ({shapeB.name})</div>
          </div>
        </div>
      );
    }

    return null;
  };

  // Render World Map
  if (activeWorld === null) {
    const totalStars = playStarCounts.reduce((a, b) => a + b, 0);

    return (
      <div className="play-phase">
        <div className="play-header">
          <div className="play-xp-badge">🎮 Phase 4: Practice</div>
          <h2 className="play-title" style={{ color: 'var(--gold)', marginTop: '8px' }}>Practice World Map</h2>
          <p className="play-subtitle">Complete levels by earning stars to unlock new worlds!</p>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '6px', fontWeight: '600' }}>
            Total Stars: ⭐ <strong>{totalStars} / 30</strong>
          </div>
        </div>

        {/* Map Grid */}
        <div className="world-map">
          {WORLDS.map((world, idx) => {
            const isUnlocked = idx <= playUnlockedWorld;
            const stars = playStarCounts[idx] || 0;
            
            return (
              <div 
                key={idx}
                className={`world-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                style={{ '--world-color': world.color }}
                onClick={() => isUnlocked && startWorldLevel(idx)}
              >
                {!isUnlocked ? (
                  <div className="world-lock"><Lock size={18} color="rgba(255,255,255,0.4)" /></div>
                ) : (
                  stars === 3 && (
                    <div style={{ position: 'absolute', top: '12px', right: '12px', color: 'var(--green-light)', fontSize: '0.7rem', fontWeight: 'bold', border: '1.5px solid var(--green-light)', padding: '2px 6px', borderRadius: '8px' }}>
                      MASTERED
                    </div>
                  )
                )}

                <div className="world-icon">{world.icon}</div>
                <div className="world-name">{world.name}</div>
                <div className="world-desc" style={{ fontSize: '0.8rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  {world.desc}
                </div>

                {isUnlocked && (
                  <div className="world-stars">
                    {Array.from({ length: 3 }).map((_, sIdx) => (
                      <span key={sIdx} style={{ color: sIdx < stars ? 'var(--gold)' : 'rgba(255,255,255,0.2)' }}>
                        ★
                      </span>
                    ))}
                  </div>
                )}
                
                {isUnlocked && (
                  <Button variant="primary" className="btn-sm world-play-btn" style={{ background: world.color, border: 'none', color: 'white' }}>
                    <Play size={12} fill="white" /> Practice
                  </Button>
                )}
              </div>
            );
          })}
        </div>

        {playUnlockedWorld >= 9 && playStarCounts[9] >= 1 && (
          <Button 
            onClick={onNext} 
            variant="green" 
            className="btn-lg"
            style={{ marginTop: '24px' }}
          >
            Advance to Reflection! <ChevronRight size={18} />
          </Button>
        )}
      </div>
    );
  }

  // Active question rendering
  const currentQ = questions[questionIndex];

  return (
    <div className="play-phase">
      {showConfetti && <Confetti duration={3500} />}
      
      {/* Active Level HUD */}
      <div className="hud">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
            WORLD {activeWorld + 1}: {WORLDS[activeWorld].name}
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Question {questionIndex + 1} of 10
          </span>
        </div>

        {/* Hearts list */}
        <div className="hud-item" style={{ background: 'rgba(239, 83, 80, 0.15)', border: '1px solid rgba(239, 83, 80, 0.3)', color: 'var(--red-light)' }}>
          {Array.from({ length: 3 }).map((_, hIdx) => (
            <Heart 
              key={hIdx} 
              size={16} 
              fill={hIdx < hearts ? 'var(--red)' : 'none'} 
              color={hIdx < hearts ? 'var(--red)' : 'rgba(255,255,255,0.3)'} 
              style={{ marginRight: '2px' }}
            />
          ))}
        </div>

        {/* Streak Flame */}
        {streak > 0 && (
          <div className="hud-item streak-fire" style={{ background: 'rgba(255, 112, 67, 0.15)', border: '1px solid rgba(255, 112, 67, 0.3)', color: 'var(--coral)' }}>
            <Flame size={16} fill="var(--coral)" />
            <span style={{ fontSize: '0.95rem' }}>{streak} Streak</span>
          </div>
        )}
      </div>

      {/* Progress Dots */}
      <div className="progress-dots" style={{ marginBottom: '12px' }}>
        {Array.from({ length: 10 }).map((_, idx) => {
          let dotClass = 'progress-dot';
          if (idx === questionIndex) dotClass += ' active';
          else if (idx < questionIndex) dotClass += ' completed';
          return <div key={idx} className={dotClass} />;
        })}
      </div>

      {/* Level Complete view */}
      {levelState === 'complete' && (
        <Card className="world-complete-card">
          <div className="world-complete-icon">🏆</div>
          <h2 className="world-complete-title">Level Complete!</h2>
          <div className="world-complete-score">Score: {score} / 10</div>
          
          <div className="world-complete-stars">
            {Array.from({ length: 3 }).map((_, sIdx) => {
              const starsEarned = score >= 10 ? 3 : score >= 8 ? 2 : score >= 6 ? 1 : 0;
              return (
                <span 
                  key={sIdx} 
                  className={`world-star ${sIdx < starsEarned ? 'earned' : ''}`}
                  style={{ color: 'var(--gold)' }}
                >
                  ★
                </span>
              );
            })}
          </div>

          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            {score >= 6 ? 'Fantastic Work! You unlocked the next world!' : 'Try again to earn at least 1 star and unlock the next world.'}
          </p>

          <Button onClick={handleReturnToMap} variant="primary" className="btn-md">
            Return to Map
          </Button>
        </Card>
      )}

      {/* Level Failed view */}
      {levelState === 'failed' && (
        <Card className="world-complete-card" style={{ border: '2px solid var(--red)' }}>
          <div className="world-complete-icon" style={{ color: 'var(--red-light)' }}><ShieldAlert size={48} /></div>
          <h2 className="world-complete-title" style={{ marginTop: '8px' }}>Level Failed</h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', margin: '12px 0 20px' }}>
            You ran out of hearts! Don't worry — practice makes perfect. Let's return to the world map to try again.
          </p>

          <Button onClick={handleReturnToMap} variant="primary" className="btn-md" style={{ background: 'var(--red)', color: 'white' }}>
            Return to Map
          </Button>
        </Card>
      )}

      {/* Active quiz view */}
      {!levelState && currentQ && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Card className="question-card">
            {/* Visual Shape Renderer */}
            {renderVisualArea(currentQ)}

            {/* Prompt text with audio narrator button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <p className="question-text" style={{ margin: 0 }}>{currentQ.questionText}</p>
              <button 
                className="speaker-btn" 
                onClick={handleSpeakQuestion}
                title="Listen to question"
                aria-label="Listen to question"
              >
                <Volume2 size={18} color="var(--gold)" />
              </button>
            </div>

            {/* Explicit Hint Button */}
            <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0 16px' }}>
              <button className="hint-btn" onClick={handleOpenHint}>
                <Lightbulb size={16} color="var(--gold)" /> 💡 Hint
              </button>
            </div>

            {/* Options grid */}
            <div className="options-grid">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === opt;
                const isCorrect = opt === currentQ.correctAnswer;
                
                let btnClass = 'option-btn';
                if (isSelected) btnClass += ' selected';
                if (revealedCorrect && isCorrect) btnClass += ' correct';
                else if (wrongAttempts.includes(idx)) btnClass += ' wrong';
                else if (revealedCorrect) btnClass += ' disabled';

                return (
                  <button
                    key={idx}
                    className={btnClass}
                    onClick={() => handleOptionClick(opt, idx)}
                    disabled={revealedCorrect || wrongAttempts.includes(idx)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* Hint Modal */}
      <PopupModal
        isOpen={activeModal === 'hint'}
        onClose={() => setActiveModal(null)}
        title="Question Hint"
        icon="💡"
        variant="hint"
        audioText={currentQ?.hint1}
        audioEnabled={audioEnabled}
        confirmText="Got it!"
      >
        <p style={{ margin: '8px 0', fontSize: '1rem' }}>
          {currentQ?.hint1}
        </p>
        {currentQ?.hint2 && (
          <p style={{ marginTop: '8px', fontSize: '0.9rem', color: 'var(--gold-light)' }}>
            <strong>Extra Helper:</strong> {currentQ.hint2}
          </p>
        )}
      </PopupModal>

      {/* Success Feedback Modal */}
      <PopupModal
        isOpen={activeModal === 'feedback_correct'}
        onClose={advanceQuestion}
        title="Excellent!"
        icon="🎉"
        variant="success"
        audioText="Excellent! That's correct!"
        audioEnabled={audioEnabled}
        confirmText="Next Question ➔"
        onConfirm={advanceQuestion}
      >
        <p style={{ fontSize: '1rem', color: 'var(--green-light)', fontWeight: 'bold' }}>
          Correct Answer! +10 XP
        </p>
        <p style={{ marginTop: '8px', fontSize: '0.9rem' }}>
          {currentQ?.explanation}
        </p>
      </PopupModal>

      {/* Wrong Feedback Modal */}
      <PopupModal
        isOpen={activeModal === 'feedback_wrong'}
        onClose={() => setActiveModal(null)}
        title="Not Quite Right"
        icon="🤔"
        variant="error"
        audioText={currentQ?.hint1}
        audioEnabled={audioEnabled}
        confirmText="Try Again"
      >
        <p style={{ fontSize: '0.95rem', color: 'var(--red-light)' }}>
          Take a close look and test the corner carefully!
        </p>
        <p style={{ marginTop: '8px', fontSize: '0.9rem' }}>
          💡 <strong>Hint:</strong> {currentQ?.hint1}
        </p>
      </PopupModal>

      {/* Special graduates Badge Modal */}
      {showBadgeModal && (
        <div 
          className="feedback-overlay" 
          style={{ zIndex: 400 }}
          onClick={() => setShowBadgeModal(false)}
        >
          <Card 
            className="certificate-card"
            style={{ 
              border: '3px solid var(--gold)', 
              background: 'linear-gradient(135deg, #1e003c 0%, var(--bg-card-solid) 100%)',
              position: 'relative'
            }}
          >
            <div className="cert-badge"><Award size={64} color="var(--gold)" /></div>
            <h2 className="cert-title" style={{ color: 'var(--gold)' }}>Angle Master unlocked!</h2>
            <p style={{ margin: '12px 0', fontSize: '1rem', lineHeight: '1.6' }}>
              Incredible! You have completed the ultimate Angle Master Tower and demonstrated 100% mastery of Grade 3 angles!
            </p>
            <div 
              style={{ 
                margin: '20px 0', 
                padding: '12px', 
                background: 'rgba(255,193,7,0.15)', 
                border: '1.5px solid var(--gold)', 
                borderRadius: '12px',
                fontWeight: 'bold',
                color: 'var(--gold-light)'
              }}
            >
              🏅 SHAPE ANGLE MASTER BADGE
            </div>
            <Button onClick={() => setShowBadgeModal(false)} variant="primary" className="btn-md">
              Acknowledge Badge
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
