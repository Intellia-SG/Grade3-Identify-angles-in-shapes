import React, { useState, useEffect, useRef } from 'react';
import Card from './shared/Card';
import Button from './shared/Button';
import AngleTester from './simulation/AngleTester';
import ShapeExplorer from './simulation/ShapeExplorer';
import AngleSorter from './simulation/AngleSorter';
import { Sparkles, CheckCircle2, Play } from 'lucide-react';
import { narrate, stopNarration, sounds } from '../utils/audio';
import { 
  simulateStationAIntro, 
  simulateStationBIntro, 
  simulateStationCIntro, 
  simulateCompleteNarration 
} from '../utils/narration';

export default function SimulatePhase({ session, setSession, onNext, addXP, audioEnabled }) {
  const [activeStation, setActiveStation] = useState(0); // 0: Station A, 1: Station B, 2: Station C
  const completed = session.simulateCompletedStations;
  const nextTimeoutRef = useRef(null);

  useEffect(() => {
    // Narrate station introduction when switching stations
    stopNarration();
    let script = [];
    if (activeStation === 0) script = simulateStationAIntro();
    else if (activeStation === 1) script = simulateStationBIntro();
    else if (activeStation === 2) script = simulateStationCIntro();
    
    const queue = narrate(script, audioEnabled);
    return () => {
      queue.cancel();
      if (nextTimeoutRef.current) {
        clearTimeout(nextTimeoutRef.current);
      }
    };
  }, [activeStation, audioEnabled]);

  const handleStationComplete = (index) => {
    if (completed[index]) return; // Already marked complete
    
    sounds.badge();
    addXP(50); // Big completion reward

    const nextCompleted = [...completed];
    nextCompleted[index] = true;
    
    setSession(prev => ({
      ...prev,
      simulateCompletedStations: nextCompleted
    }));

    // Clear any existing timeout
    if (nextTimeoutRef.current) {
      clearTimeout(nextTimeoutRef.current);
    }

    // Auto-advance to the next station after 2.5 seconds
    if (index === 0) {
      nextTimeoutRef.current = setTimeout(() => {
        setActiveStation(1);
      }, 2500);
    } else if (index === 1) {
      nextTimeoutRef.current = setTimeout(() => {
        setActiveStation(2);
      }, 2500);
    }

    // If all completed, play general simulation complete voiceover
    const allDone = nextCompleted.every(val => val === true);
    if (allDone) {
      setTimeout(() => {
        narrate(simulateCompleteNarration(), audioEnabled);
      }, 1000);
    }
  };

  const handleNextStation = () => {
    if (nextTimeoutRef.current) {
      clearTimeout(nextTimeoutRef.current);
    }
    sounds.click();
    setActiveStation(prev => Math.min(prev + 1, 2));
  };

  const handleSelectStation = (index) => {
    sounds.click();
    setActiveStation(index);
  };

  const allStationsDone = completed.every(val => val === true);

  return (
    <div className="simulate-phase">
      <div className="simulate-header" style={{ marginBottom: '8px' }}>
        <div className="simulate-label" style={{ background: 'var(--purple-light)', display: 'inline-block', padding: '2px 12px', fontSize: '0.9rem', borderRadius: 'var(--radius-full)', color: 'white' }}>Phase 3: Simulate</div>
        <h2 style={{ fontFamily: 'var(--font-display)', color: 'white', marginTop: '2px', fontSize: '1.5rem' }}>Angle Tester Sandbox</h2>
      </div>

      {/* Terminal tabs */}
      <div 
        style={{ 
          display: 'flex', 
          gap: '8px', 
          justifyContent: 'center', 
          marginBottom: '12px',
          width: '100%',
          maxWidth: '560px'
        }}
      >
        {[
          { label: 'Station A: Tester', desc: 'Drag-and-snap check' },
          { label: 'Station B: Explorer', desc: 'Tap-to-tally angles' },
          { label: 'Station C: Sorter', desc: 'Sort shapes into bins' }
        ].map((station, idx) => {
          const isActive = idx === activeStation;
          const isDone = completed[idx];
          
          return (
            <button
              key={idx}
              onClick={() => handleSelectStation(idx)}
              style={{
                flex: 1,
                padding: '6px 8px',
                borderRadius: '12px',
                background: isActive ? 'var(--bg-card-solid)' : 'rgba(255,255,255,0.06)',
                border: isActive ? '2px solid var(--purple-light)' : '1px solid rgba(255,255,255,0.1)',
                color: 'white',
                cursor: 'pointer',
                textAlign: 'center',
                transition: '0.2s',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                {isDone && <CheckCircle2 size={12} color="var(--green-light)" fill="none" />}
                <span>{station.label}</span>
              </div>
              <span style={{ fontSize: '0.6rem', color: isActive ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)' }}>
                {station.desc}
              </span>
            </button>
          );
        })}
      </div>

      {/* active station content card */}
      <Card style={{ width: '100%', maxWidth: '560px', padding: '16px 20px', background: 'var(--bg-card)' }}>
        {activeStation === 0 && (
          <AngleTester 
            onComplete={() => handleStationComplete(0)} 
            addXP={addXP}
            audioEnabled={audioEnabled}
          />
        )}
        {activeStation === 1 && (
          <ShapeExplorer 
            onComplete={() => handleStationComplete(1)} 
            addXP={addXP}
            audioEnabled={audioEnabled}
          />
        )}
        {activeStation === 2 && (
          <AngleSorter 
            onComplete={() => handleStationComplete(2)} 
            addXP={addXP}
            audioEnabled={audioEnabled}
          />
        )}

        {/* Next Station button */}
        {!allStationsDone && (
          <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', marginTop: '12px', minHeight: '32px' }}>
            {completed[activeStation] ? (
              <Button 
                onClick={handleNextStation} 
                variant="primary" 
                className="btn-sm"
                style={{ 
                  width: '90px',
                  height: '32px',
                  padding: '4px 10px',
                  fontSize: '0.8rem',
                  lineHeight: '1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                Next
              </Button>
            ) : (
              <div style={{ height: '32px' }} />
            )}
          </div>
        )}

        {/* Unlock play phase button */}
        {allStationsDone && (
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
            <Button 
              onClick={onNext} 
              variant="primary" 
              className="btn-md"
              style={{ 
                width: '260px'
              }}
            >
              <Play size={20} fill="#1a1a2e" /> Play Phase unlocked!
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
