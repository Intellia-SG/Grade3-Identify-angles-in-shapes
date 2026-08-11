import React, { useState, useEffect } from 'react';
import FloatingNumbers from './components/FloatingNumbers';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/WonderPhase';
import StoryPhase from './components/StoryPhase';
import SimulatePhase from './components/SimulatePhase';
import PlayPhase from './components/PlayPhase';
import ReflectPhase from './components/ReflectPhase';
import { Volume2, VolumeX, Home, RefreshCw, Star } from 'lucide-react';
import { sounds, stopNarration } from './utils/audio';

const STORAGE_KEY = 'equal-angles-session';
const SESSION_EXPIRY_MS = 24 * 60 * 60 * 1000; // 24 hours

const PHASES = ['wonder', 'story', 'simulate', 'play', 'reflect'];
const PHASE_LABELS = {
  wonder: 'Wonder',
  story: 'Story',
  simulate: 'Simulate',
  play: 'Practice',
  reflect: 'Reflect'
};

const DEFAULT_STATE = {
  currentPhase: 'intro', // 'intro', 'wonder', 'story', 'simulate', 'play', 'reflect'
  currentStorySlide: 0,
  simulateCompletedStations: [false, false, false], // Station A, B, C
  playUnlockedWorld: 0, // 0 to 9
  playXP: 0,
  playStarCounts: Array(10).fill(0), // Stars earned in each of the 10 worlds
  reflectJournalText: '',
  reflectConfidence: null, // 1: Low, 2: Mid, 3: High
  timestamp: null
};

export default function App() {
  const [session, setSession] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const now = Date.now();
        // Check 24 hour expiry
        if (parsed.timestamp && now - parsed.timestamp < SESSION_EXPIRY_MS) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Error loading session:", e);
    }
    return { ...DEFAULT_STATE, timestamp: Date.now() };
  });

  const [audioEnabled, setAudioEnabled] = useState(() => {
    const saved = localStorage.getItem('equal-audio-enabled');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [showXpPopup, setShowXpPopup] = useState(null);

  // Sync session state to local storage
  useEffect(() => {
    const stateToSave = { ...session, timestamp: session.timestamp || Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  }, [session]);

  // Sync audio preference to local storage
  useEffect(() => {
    localStorage.setItem('equal-audio-enabled', JSON.stringify(audioEnabled));
  }, [audioEnabled]);

  const toggleAudio = () => {
    sounds.click();
    setAudioEnabled(prev => !prev);
    stopNarration();
  };

  const handleResetSession = () => {
    sounds.click();
    if (window.confirm("Are you sure you want to reset your learning progress?")) {
      stopNarration();
      const freshState = { ...DEFAULT_STATE, timestamp: Date.now() };
      setSession(freshState);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(freshState));
    }
  };

  const handleGoHome = () => {
    sounds.click();
    stopNarration();
    setSession(prev => ({ ...prev, currentPhase: 'intro' }));
  };

  const setPhase = (phaseName) => {
    sounds.click();
    stopNarration();
    setSession(prev => ({ ...prev, currentPhase: phaseName }));
  };

  const addXP = (amount) => {
    setSession(prev => ({ ...prev, playXP: prev.playXP + amount }));
    setShowXpPopup(amount);
    setTimeout(() => setShowXpPopup(null), 1500);
  };

  const handleStartJourney = () => {
    setSession(prev => ({ ...prev, currentPhase: 'wonder' }));
  };

  return (
    <div className={`app-container ${session.currentPhase === 'intro' ? 'no-scroll' : ''}`}>
      {/* Background drifting symbols */}
      <FloatingNumbers />

      {session.currentPhase !== 'intro' && (
        <>
          <div className="top-left-controls">
            <button className="home-btn" onClick={handleGoHome}>
              <Home size={16} /> Home
            </button>
            
            <button 
              className="home-btn reset-btn" 
              onClick={handleResetSession} 
              title="Reset Lesson Progress"
            >
              <RefreshCw size={14} /> Reset
            </button>
          </div>

          {/* Top Journey Tracker */}
          <div className="journey-bar">
            {PHASES.map((p, idx) => {
              const isActive = p === session.currentPhase;
              const isCompleted = PHASES.indexOf(session.currentPhase) > idx;
              return (
                <React.Fragment key={p}>
                  <button
                    className={`journey-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    onClick={() => setPhase(p)}
                    style={{ border: 'none', background: 'none', cursor: 'pointer' }}
                  >
                    <div className="journey-step-dot">
                      {isCompleted ? '✓' : idx + 1}
                    </div>
                    <span className="journey-step-label">{PHASE_LABELS[p]}</span>
                  </button>
                  {idx < PHASES.length - 1 && (
                    <div className={`journey-connector ${PHASES.indexOf(session.currentPhase) > idx ? 'filled' : ''}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Floating HUD showing XP */}
          <div style={{ position: 'fixed', top: '16px', right: '80px', zIndex: 100, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="hud-item" style={{ background: 'rgba(255, 193, 7, 0.15)', border: '1px solid rgba(255, 193, 7, 0.3)', color: 'var(--gold)', padding: '6px 14px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem' }}>
              <Star size={16} fill="var(--gold)" />
              <span>{session.playXP} XP</span>
            </div>
          </div>
        </>
      )}

      {/* Floating XP Popup notification */}
      {showXpPopup !== null && (
        <div className="xp-popup">+{showXpPopup} XP</div>
      )}

      {/* Main Content Wrapper with Top-Right Audio Button */}
      <div className="phase-wrapper">
        <button 
          className="audio-toggle-btn" 
          onClick={toggleAudio} 
          title={audioEnabled ? "Mute audio" : "Unmute audio"}
          aria-label={audioEnabled ? "Mute audio" : "Unmute audio"}
        >
          {audioEnabled ? <Volume2 color="#ffc107" size={22} /> : <VolumeX color="rgba(255,255,255,0.5)" size={22} />}
        </button>

        {/* Core Phase Rendering */}
        {session.currentPhase === 'intro' && (
          <IntroScreen 
            onStart={handleStartJourney} 
            onSelectPhase={(phase) => setPhase(phase)}
            audioEnabled={audioEnabled}
            toggleAudio={toggleAudio}
          />
        )}

        {session.currentPhase === 'wonder' && (
          <WonderPhase 
            onNext={() => setPhase('story')} 
            audioEnabled={audioEnabled}
          />
        )}

        {session.currentPhase === 'story' && (
          <StoryPhase 
            session={session}
            setSession={setSession}
            onNext={() => setPhase('simulate')} 
            audioEnabled={audioEnabled}
          />
        )}

        {session.currentPhase === 'simulate' && (
          <SimulatePhase 
            session={session}
            setSession={setSession}
            onNext={() => setPhase('play')} 
            addXP={addXP}
            audioEnabled={audioEnabled}
          />
        )}

        {session.currentPhase === 'play' && (
          <PlayPhase 
            session={session}
            setSession={setSession}
            onNext={() => setPhase('reflect')} 
            addXP={addXP}
            audioEnabled={audioEnabled}
          />
        )}

        {session.currentPhase === 'reflect' && (
          <ReflectPhase 
            session={session}
            setSession={setSession}
            addXP={addXP}
            audioEnabled={audioEnabled}
            onRestart={handleResetSession}
          />
        )}
      </div>
    </div>
  );
}
