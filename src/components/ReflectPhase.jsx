import React, { useState, useEffect } from 'react';
import Card from './shared/Card';
import Button from './shared/Button';
import Confetti from './shared/Confetti';
import { Award, Star, FileText } from 'lucide-react';
import { sounds, speak, stopNarration, narrate } from '../utils/audio';
import { 
  reflectIntroNarration, 
  reflectCongratsNarration, 
  reflectConfidenceNarration, 
  reflectCertNarration 
} from '../utils/narration';

export default function ReflectPhase({ session, setSession, addXP, audioEnabled, onRestart }) {
  const [step, setStep] = useState(0); // 0: Journal text, 1: Confidence poll, 2: Certificate
  const [journalInput, setJournalInput] = useState(session.reflectJournalText || '');
  const [confidence, setConfidence] = useState(session.reflectConfidence);

  useEffect(() => {
    // Initial reflect prompt
    stopNarration();
    if (step === 0) {
      narrate(reflectIntroNarration(), audioEnabled);
    } else if (step === 1) {
      narrate(reflectConfidenceNarration(), audioEnabled);
    } else if (step === 2) {
      narrate(reflectCertNarration(), audioEnabled);
    }
  }, [step, audioEnabled]);

  const handleJournalSubmit = (e) => {
    e.preventDefault();
    if (!journalInput.trim() || journalInput.trim().length < 10) {
      sounds.wrong();
      speak("Please write a bit more about what you learned. Try at least a few words!", audioEnabled);
      return;
    }

    sounds.ching();
    addXP(50); // Reflection completion reward
    setSession(prev => ({ ...prev, reflectJournalText: journalInput }));
    
    // Play transition congrats narration
    narrate(reflectCongratsNarration(), audioEnabled);
    
    setTimeout(() => {
      setStep(1);
    }, 1500);
  };

  const handleSelectConfidence = (level) => {
    sounds.badge();
    setConfidence(level);
    setSession(prev => ({ ...prev, reflectConfidence: level }));
    
    setTimeout(() => {
      setStep(2);
    }, 800);
  };

  const totalStars = session.playStarCounts.reduce((a, b) => a + b, 0);

  return (
    <div className="reflect-phase" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {step === 2 && <Confetti duration={4000} />}
      
      {step === 0 && (
        <Card style={{ width: '100%', maxWidth: '500px', padding: '24px', background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <FileText size={20} color="var(--purple-light)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>My Math Journal</h2>
          </div>
          
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>
            <strong>Wei Ming</strong> wants to know: <strong>What is the most interesting thing you learned about angles in shapes today?</strong>
          </p>

          <form onSubmit={handleJournalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <textarea
              className="journal-textarea"
              placeholder="Example: I learned that squares have 4 right angles and some shapes like kites have corners wider than a right angle..."
              value={journalInput}
              onChange={(e) => setJournalInput(e.target.value)}
              rows="4"
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '12px',
                background: 'rgba(0,0,0,0.25)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'white',
                fontSize: '0.9rem',
                fontFamily: 'inherit',
                outline: 'none',
                resize: 'none'
              }}
            />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>Write at least 10 characters</span>
              <span>{journalInput.length} chars</span>
            </div>

            <Button 
              type="submit" 
              variant="primary" 
              className="btn-lg"
              disabled={journalInput.trim().length < 10}
            >
              Submit Journal Entry
            </Button>
          </form>
        </Card>
      )}

      {step === 1 && (
        <Card style={{ width: '100%', maxWidth: '500px', padding: '24px', background: 'var(--bg-card)', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '12px' }}>Self-Assessment</h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            How confident do you feel now about identifying and classifying angles in shapes?
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { level: 1, emoji: '😔', label: 'Not confident yet', desc: 'I need to practice more.' },
              { level: 2, emoji: '🙂', label: 'Getting there!', desc: 'I understand most of it.' },
              { level: 3, emoji: '😎', label: 'Super confident!', desc: 'I can classify angles easily!' }
            ].map(item => (
              <button
                key={item.level}
                onClick={() => handleSelectConfidence(item.level)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '14px',
                  borderRadius: '16px',
                  background: confidence === item.level ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255,255,255,0.06)',
                  border: confidence === item.level ? '2px solid var(--purple-light)' : '1px solid rgba(255,255,255,0.1)',
                  cursor: 'pointer',
                  color: 'white',
                  textAlign: 'left',
                  transition: '0.2s'
                }}
              >
                <span style={{ fontSize: '2rem' }}>{item.emoji}</span>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 'bold' }}>{item.label}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.desc}</span>
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}

      {step === 2 && (
        <Card className="certificate-card" style={{ width: '100%', maxWidth: '520px', margin: '0 auto' }}>
          <div className="cert-border-inner" />
          
          <div className="cert-badge">
            <Award size={64} color="var(--gold)" />
          </div>

          <h1 className="cert-title" style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)', letterSpacing: '0.5px' }}>
            CERTIFICATE OF EXCELLENCE
          </h1>

          <p style={{ fontSize: '0.95rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.85)', margin: '14px 0 20px', lineHeight: '1.6' }}>
            This certifies that the learner has successfully mastered all interactive simulation stations and completed the 100-question play bank to become a:
          </p>

          <div 
            style={{ 
              fontSize: '1.25rem', 
              fontWeight: 'bold', 
              color: 'white', 
              background: 'rgba(255,193,7,0.12)', 
              border: '2px solid var(--gold)',
              padding: '10px 20px',
              borderRadius: '20px',
              display: 'inline-block',
              marginBottom: '20px',
              fontFamily: 'var(--font-display)'
            }}
          >
            🏅 SHAPE ANGLE MASTER 🏅
          </div>

          {/* Stats recap row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', margin: '12px 0 24px', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Star size={16} fill="var(--gold)" color="var(--gold)" />
              <span><strong>{session.playXP}</strong> XP</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Star size={16} fill="var(--green-light)" color="var(--green-light)" />
              <span><strong>{totalStars}</strong> World Stars</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', width: '100%' }}>
            <Button onClick={onRestart} variant="outline" className="btn-sm">
              Restart Journey
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
