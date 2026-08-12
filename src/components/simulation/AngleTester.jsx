import React, { useState, useRef, useEffect } from 'react';
import ShapeSVG from './ShapeSVG';
import { SHAPES } from '../../data/shapes';
import Button from '../shared/Button';
import Card from '../shared/Card';
import { getSnappingRotation } from '../../utils/angleMath';
import { sounds, speak } from '../../utils/audio';

export default function AngleTester({ onComplete, addXP, audioEnabled }) {
  // Test shapes: right triangle, square, kite
  const testShapes = SHAPES.filter(s => ['right_triangle', 'square', 'kite'].includes(s.id));
  const [shapeIndex, setShapeIndex] = useState(0);
  const activeShape = testShapes[shapeIndex];

  // Dragging states
  const [testerPos, setTesterPos] = useState({ x: 460, y: 150 });
  const [testerRotation, setTesterRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [snappedVertex, setSnappedVertex] = useState(null);

  // Classification progress
  const [testedVertices, setTestedVertices] = useState({}); // vertexId -> classification ('right' | 'smaller' | 'greater')
  const [showFeedback, setShowFeedback] = useState(null); // 'correct' | 'wrong'

  // Ref to the playground area to get client coords
  const playgroundRef = useRef(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  // Reset tested vertices when shape changes
  useEffect(() => {
    setTestedVertices({});
    setSnappedVertex(null);
    setTesterPos({ x: 460, y: 150 });
    setTesterRotation(0);
  }, [shapeIndex]);

  const handlePointerDown = (e) => {
    e.preventDefault();
    if (showFeedback) return;
    
    setIsDragging(true);
    sounds.click();
    
    const rect = playgroundRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Offset from the center/corner of the tester
    dragOffsetRef.current = {
      x: x - testerPos.x,
      y: y - testerPos.y
    };
    
    setSnappedVertex(null);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    
    const rect = playgroundRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Bounds limit to prevent dragging out of sight
    const newX = Math.max(10, Math.min(rect.width - 10, x - dragOffsetRef.current.x));
    const newY = Math.max(10, Math.min(rect.height - 10, y - dragOffsetRef.current.y));
    
    setTesterPos({ x: newX, y: newY });
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);

    // Coordinate translation: The shape SVG is centered inside playground
    const svgSize = 260;
    const viewBoxSize = 200;
    const scale = svgSize / viewBoxSize;
    
    // The shape is positioned at top-left [40, 20] in the playground
    const shapeOffsetX = 40;
    const shapeOffsetY = 20;

    let nearest = null;
    let minD = Infinity;

    activeShape.vertices.forEach(v => {
      // Scale vertex coordinates
      const vx = v.point[0] * scale + shapeOffsetX;
      const vy = v.point[1] * scale + shapeOffsetY;
      
      const d = Math.hypot(testerPos.x - vx, testerPos.y - vy);
      if (d < 36 && d < minD) {
        minD = d;
        nearest = v;
      }
    });

    if (nearest) {
      sounds.ching();
      // Snap to scaled coordinates
      const vx = nearest.point[0] * scale + shapeOffsetX;
      const vy = nearest.point[1] * scale + shapeOffsetY;
      setTesterPos({ x: vx, y: vy });

      // Rotate to align
      const rot = getSnappingRotation(nearest.id, activeShape);
      setTesterRotation(rot);
      setSnappedVertex(nearest);
      speak(`Aligning with vertex ${nearest.label}. Classify this angle!`, audioEnabled);
    } else {
      setTesterRotation(0);
      setSnappedVertex(null);
    }
  };

  const handleClassify = (choice) => {
    if (!snappedVertex) return;
    
    const isCorrect = choice === snappedVertex.angleType;
    if (isCorrect) {
      sounds.correct();
      addXP(10);
      setTestedVertices(prev => ({ ...prev, [snappedVertex.id]: choice }));
      setShowFeedback('correct');
      setTimeout(() => {
        setShowFeedback(null);
        setSnappedVertex(null);
        // Reset tester position slightly off-shape so they can drag again
        setTesterPos({ x: 460, y: 150 });
        setTesterRotation(0);
      }, 1000);
    } else {
      sounds.wrong();
      setShowFeedback('wrong');
      speak("Look closely! Does the angle open wider, narrower, or match the paper corner?", audioEnabled);
      setTimeout(() => setShowFeedback(null), 1200);
    }
  };

  // Check if all shape vertices are tested
  const isShapeDone = activeShape.vertices.every(v => testedVertices[v.id]);

  const handleNextShape = () => {
    sounds.click();
    if (shapeIndex < testShapes.length - 1) {
      setShapeIndex(prev => prev + 1);
    } else {
      onComplete(); // Complete this station
    }
  };

  // Color mapping for tested vertices
  const vertexColors = {};
  activeShape.vertices.forEach(v => {
    if (testedVertices[v.id]) {
      if (testedVertices[v.id] === 'right') vertexColors[v.id] = 'var(--blue-bright)';
      else if (testedVertices[v.id] === 'smaller') vertexColors[v.id] = 'var(--gold)';
      else vertexColors[v.id] = 'var(--coral)';
    }
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '20px' }}>
      <div className="simulate-tip">
        🎯 <strong>Station A:</strong> Drag the blue plastic right-angle tester by its corner onto any shape vertex (marked A, B, C) to check its angle!
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: '680px', fontSize: '1.1rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
        <span>Active Shape: <strong style={{ color: 'var(--gold)' }}>{activeShape.name}</strong></span>
        <span>Tested Corners: <strong style={{ color: 'var(--green-light)' }}>{Object.keys(testedVertices).length} / {activeShape.vertices.length}</strong></span>
      </div>

      {/* Interactive Drag & Snap Playground */}
      <div 
        ref={playgroundRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '680px',
          height: '300px',
          background: 'rgba(255,255,255,0.05)',
          border: '1.5px solid rgba(255,255,255,0.12)',
          borderRadius: '20px',
          overflow: 'hidden',
          touchAction: 'none',
          userSelect: 'none'
        }}
      >
        {/* Render SVG Shape */}
        <div style={{ position: 'absolute', left: '40px', top: '20px', width: '260px', height: '260px' }}>
          <ShapeSVG 
            shape={activeShape} 
            highlightedVertexId={snappedVertex?.id}
            vertexColors={vertexColors}
            style={{ maxWidth: '260px', maxHeight: '260px' }}
          />
        </div>

        {/* Draggable plastic right-angle tester */}
        <div
          onPointerDown={handlePointerDown}
          style={{
            position: 'absolute',
            left: `${testerPos.x}px`,
            top: `${testerPos.y}px`,
            width: '100px',
            height: '100px',
            marginLeft: '-5px',
            marginTop: '-95px', // corner is bottom-left of tester [0, 100]
            transform: `rotate(${testerRotation}deg)`,
            transformOrigin: '0px 100px', // corner of the tester
            cursor: isDragging ? 'grabbing' : 'grab',
            zIndex: 10,
            pointerEvents: showFeedback ? 'none' : 'auto',
            transition: isDragging ? 'none' : 'transform 0.15s ease, left 0.15s ease, top 0.15s ease'
          }}
        >
          {/* Glass-plastic design of right angle ruler */}
          <svg width="100" height="100" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
            {/* Triangular ruler */}
            <polygon 
              points="0,100 100,100 0,0" 
              fill="rgba(33, 150, 243, 0.25)" 
              stroke="rgba(33, 150, 243, 0.85)" 
              strokeWidth="3" 
            />
            {/* Inner triangle hole cut */}
            <polygon 
              points="20,85 75,85 20,30" 
              fill="none" 
              stroke="rgba(33, 150, 243, 0.45)" 
              strokeWidth="2" 
            />
            {/* Grid markings */}
            <line x1="0" y1="100" x2="0" y2="0" stroke="rgba(33, 150, 243, 0.9)" strokeWidth="3.5" />
            <line x1="0" y1="100" x2="100" y2="100" stroke="rgba(33, 150, 243, 0.9)" strokeWidth="3.5" />
            {/* Tick ruler marks */}
            {[15, 30, 45, 60, 75, 90].map(val => (
              <React.Fragment key={val}>
                <line x1="0" y1={100 - val} x2="8" y2={100 - val} stroke="rgba(33, 150, 243, 0.9)" strokeWidth="1.5" />
                <line x1={val} y1="100" x2={val} y2="92" stroke="rgba(33, 150, 243, 0.9)" strokeWidth="1.5" />
              </React.Fragment>
            ))}
            {/* Small red target circle at corner */}
            <circle cx="0" cy="100" r="4.5" fill="#ef5350" />
          </svg>
        </div>

        {/* Floating instruction prompt */}
        {!snappedVertex && !isDragging && (
          <div 
            style={{ 
              position: 'absolute', 
              right: '24px', 
              top: '24px', 
              background: 'rgba(0,0,0,0.6)',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '1rem',
              color: 'white',
              fontWeight: 'bold',
              pointerEvents: 'none'
            }}
          >
            ⬅ Drag Tester from here
          </div>
        )}
      </div>

      {/* Snap action options */}
      {snappedVertex && (
        <Card 
          style={{ 
            width: '100%', 
            maxWidth: '680px', 
            padding: '20px', 
            background: 'var(--bg-card-solid)',
            textAlign: 'center',
            animation: 'slideUp 0.25s ease'
          }}
        >
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '14px' }}>
            Corner {snappedVertex.label} is snapped! How does it match the tester?
          </div>
          
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', width: '100%', flexWrap: 'nowrap' }}>
            <Button onClick={() => handleClassify('smaller')} variant="outline" className="btn-sm" style={{ flex: 1, borderColor: 'var(--gold)', color: 'var(--gold-light)', fontSize: '0.95rem', padding: '12px 8px', textAlign: 'center', whiteSpace: 'nowrap' }}>
              Smaller than Right Angle
            </Button>
            <Button onClick={() => handleClassify('right')} variant="outline" className="btn-sm" style={{ flex: 1, borderColor: 'var(--blue-bright)', color: 'white', fontSize: '0.95rem', padding: '12px 8px', textAlign: 'center', whiteSpace: 'nowrap' }}>
              Right Angle
            </Button>
            <Button onClick={() => handleClassify('greater')} variant="outline" className="btn-sm" style={{ flex: 1, borderColor: 'var(--coral)', color: 'var(--coral)', fontSize: '0.95rem', padding: '12px 8px', textAlign: 'center', whiteSpace: 'nowrap' }}>
              Greater than Right Angle
            </Button>
          </div>
        </Card>
      )}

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
          {shapeIndex < testShapes.length - 1 ? 'Next Shape ➔' : 'Complete Station A!'}
        </Button>
      )}
    </div>
  );
}
