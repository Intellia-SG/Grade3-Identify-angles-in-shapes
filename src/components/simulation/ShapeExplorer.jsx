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
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '16px' }}>
      <div className="simulate-tip">
        🔍 <strong>Station B:</strong> Tap any corner (marked A, B, C) on the shape, then select its angle type!
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px', width: '100%', maxWidth: '560px' }}>
        
        {/* Interactive Shape Display Card */}
        <Card 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '16px',
            background: 'rgba(255,255,255,0.04)',
            minHeight: '210px',
            position: 'relative'
          }}
        >
          <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--gold)' }}>
            {activeShape.name}
          </div>
          
          <ShapeSVG 
            shape={activeShape} 
            highlightedVertexId={activeVertex?.id}
            vertexColors={vertexColors}
            onVertexClick={handleVertexClick}
            scale={0.8}
          />
          
          {!activeVertex && !isShapeDone && (
            <div style={{ marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              (Tap a corner to classify it)
            </div>
          )}

          {showFeedback && (
            <div 
              style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'rgba(0,0,0,0.7)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                borderRadius: 'inherit' 
              }}
            >
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: showFeedback === 'correct' ? 'var(--green-light)' : 'var(--red-light)' }}>
                {showFeedback === 'correct' ? '✨ Correct!' : '❌ Try Again'}
              </div>
            </div>
          )}
        </Card>

        {/* Tally Sheet & Options Dashboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          {/* Classification Options */}
          {activeVertex ? (
            <Card style={{ padding: '12px', background: 'var(--bg-card-solid)', border: '1px solid rgba(255,255,255,0.15)' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px', textAlign: 'center' }}>
                Classify Corner {activeVertex.label}:
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Button onClick={() => handleClassifyChoice('smaller')} variant="outline" className="btn-sm" style={{ borderColor: 'var(--gold)', color: 'var(--gold-light)' }}>
                  Smaller than Right
                </Button>
                <Button onClick={() => handleClassifyChoice('right')} variant="outline" className="btn-sm" style={{ borderColor: 'var(--blue-bright)', color: 'white' }}>
                  Right Angle
                </Button>
                <Button onClick={() => handleClassifyChoice('greater')} variant="outline" className="btn-sm" style={{ borderColor: 'var(--coral)', color: 'var(--coral)' }}>
                  Greater than Right
                </Button>
              </div>
            </Card>
          ) : (
            <Card style={{ padding: '16px', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '120px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {isShapeDone ? '🎉 All corners classified!' : 'Tap a white corner dot on the shape to start classifying!'}
            </Card>
          )}

          {/* Real-time Tally Dashboard */}
          <Card style={{ padding: '14px', background: 'rgba(0,0,0,0.2)' }}>
            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 'bold', letterSpacing: '0.5px' }}>
              Angle Tally Sheet
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '4px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ color: 'var(--blue-bright)', fontWeight: 'bold' }}>🟦 Right Angles:</span>
                <span><strong>{tally.right}</strong></span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '4px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ color: 'var(--gold)', fontWeight: 'bold' }}>🟨 Smaller than Right:</span>
                <span><strong>{tally.smaller}</strong></span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--coral)', fontWeight: 'bold' }}>🟧 Greater than Right:</span>
                <span><strong>{tally.greater}</strong></span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {isShapeDone && (
        <Button 
          onClick={handleNextShape} 
          variant="green" 
          className="btn-sm"
          style={{ marginTop: '8px', animation: 'bounceIn 0.5s ease' }}
        >
          {shapeIndex < testShapes.length - 1 ? 'Next Shape' : 'Complete Station B!'}
        </Button>
      )}
    </div>
  );
}
