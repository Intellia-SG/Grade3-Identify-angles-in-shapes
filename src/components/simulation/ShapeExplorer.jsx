import React, { useState, useEffect } from 'react';
import ShapeSVG from './ShapeSVG';
import { SHAPES } from '../../data/shapes';
import Card from '../shared/Card';
import Button from '../shared/Button';
import { sounds, speak } from '../../utils/audio';

export default function ShapeExplorer({ onComplete, addXP, audioEnabled }) {
  // Test shapes: rectangle, obtuse triangle, parallelogram
  const testShapes = SHAPES.filter(s => ['rectangle', 'obtuse_triangle', 'parallelogram'].includes(s.id));
  const [shapeIndex, setShapeIndex] = useState(0);
  const activeShape = testShapes[shapeIndex];

  // Active classification state
  const [activeVertex, setActiveVertex] = useState(null);
  const [classifiedVertices, setClassifiedVertices] = useState({}); // vertexId -> 'right' | 'smaller' | 'greater'
  const [showFeedback, setShowFeedback] = useState(null); // 'correct' | 'wrong'

  useEffect(() => {
    setClassifiedVertices({});
    setActiveVertex(null);
  }, [shapeIndex]);

  const handleVertexClick = (vertex) => {
    sounds.click();
    setActiveVertex(vertex);
    speak(`You selected Corner ${vertex.label}. Is it right, smaller, or greater than a right angle?`, audioEnabled);
  };

  const handleClassifyChoice = (choice) => {
    if (!activeVertex) return;

    const isCorrect = choice === activeVertex.angleType;
    if (isCorrect) {
      sounds.correct();
      addXP(10);
      setClassifiedVertices(prev => ({ ...prev, [activeVertex.id]: choice }));
      setShowFeedback('correct');
      setTimeout(() => {
        setShowFeedback(null);
        setActiveVertex(null);
      }, 1000);
    } else {
      sounds.wrong();
      setShowFeedback('wrong');
      speak("That's not quite right. Look at the corner opening. Is it a square corner, narrower, or wider?", audioEnabled);
      setTimeout(() => setShowFeedback(null), 1200);
    }
  };

  const vertexColors = {};
  activeShape.vertices.forEach(v => {
    if (classifiedVertices[v.id]) {
      if (classifiedVertices[v.id] === 'right') vertexColors[v.id] = 'var(--blue-bright)';
      else if (classifiedVertices[v.id] === 'smaller') vertexColors[v.id] = 'var(--gold)';
      else vertexColors[v.id] = 'var(--coral)';
    }
  });

  // Tally counts of classified vertices
  const getTally = () => {
    const counts = { right: 0, smaller: 0, greater: 0 };
    Object.values(classifiedVertices).forEach(type => {
      counts[type]++;
    });
    return counts;
  };
  const tally = getTally();

  const isShapeDone = activeShape.vertices.every(v => classifiedVertices[v.id]);

  const handleNextShape = () => {
    sounds.click();
    if (shapeIndex < testShapes.length - 1) {
      setShapeIndex(prev => prev + 1);
    } else {
      onComplete(); // Complete this station
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '20px' }}>
      <div className="simulate-tip">
        🔍 <strong>Station B:</strong> Tap any corner (marked A, B, C) on the shape, then select its angle type!
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px', width: '100%', maxWidth: '680px' }}>
        
        {/* Interactive Shape Display Card */}
        <Card 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '24px',
            background: 'rgba(255,255,255,0.04)',
            minHeight: '280px',
            position: 'relative'
          }}
        >
          <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '10px', color: 'var(--gold)' }}>
            {activeShape.name}
          </div>

          <div style={{ width: '100%', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShapeSVG 
              shape={activeShape}
              highlightedVertexId={activeVertex?.id}
              vertexColors={vertexColors}
              onVertexClick={handleVertexClick}
              style={{ maxWidth: '240px', maxHeight: '240px' }}
            />
          </div>
        </Card>

        {/* Action / Classification Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'center' }}>
          
          {/* Tally Card */}
          <Card style={{ padding: '18px', background: 'rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '1.05rem', fontWeight: 'bold', marginBottom: '10px', color: 'var(--text-secondary)' }}>
              Angle Tally:
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '1rem', fontWeight: 'bold' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--blue-bright)' }}>
                <span>Square Corners (Right):</span>
                <span>{tally.right}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gold-light)' }}>
                <span>Narrow Corners (Smaller):</span>
                <span>{tally.smaller}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--coral)' }}>
                <span>Wide Corners (Greater):</span>
                <span>{tally.greater}</span>
              </div>
            </div>
          </Card>

          {/* Active Vertex Prompt & Options */}
          {activeVertex ? (
            <Card style={{ padding: '18px', background: 'var(--bg-card-solid)', animation: 'slideUp 0.2s ease' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '12px' }}>
                Classify Corner {activeVertex.label}:
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Button onClick={() => handleClassifyChoice('smaller')} variant="outline" className="btn-sm" style={{ borderColor: 'var(--gold)', color: 'var(--gold-light)', fontSize: '1rem' }}>
                  Smaller than Right Angle
                </Button>
                <Button onClick={() => handleClassifyChoice('right')} variant="outline" className="btn-sm" style={{ borderColor: 'var(--blue-bright)', color: 'white', fontSize: '1rem' }}>
                  Right Angle
                </Button>
                <Button onClick={() => handleClassifyChoice('greater')} variant="outline" className="btn-sm" style={{ borderColor: 'var(--coral)', color: 'var(--coral)', fontSize: '1rem' }}>
                  Greater than Right Angle
                </Button>
              </div>
            </Card>
          ) : (
            <div style={{ padding: '14px', background: 'rgba(255,255,255,0.03)', borderRadius: '14px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: '600' }}>
              👆 Tap any corner dot (A, B, C...) on the shape to classify it!
            </div>
          )}

        </div>
      </div>

      {/* Correctness feed banner inside station */}
      {showFeedback && (
        <div 
          className="feedback-overlay"
          style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '16px', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}
        >
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: showFeedback === 'correct' ? 'var(--green-light)' : 'var(--red-light)', animation: 'bounceIn 0.3s ease' }}>
            {showFeedback === 'correct' ? '🎉 Correct! Well done!' : '❌ Let\'s check again!'}
          </div>
        </div>
      )}

      {/* Progress Trigger button */}
      {isShapeDone && (
        <Button 
          onClick={handleNextShape} 
          variant="green" 
          className="btn-lg"
          style={{ marginTop: '12px', animation: 'bounceIn 0.5s ease' }}
        >
          {shapeIndex < testShapes.length - 1 ? 'Next Shape ➔' : 'Complete Station B!'}
        </Button>
      )}
    </div>
  );
}
