import React, { useState } from 'react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import ShapeSVG from './ShapeSVG';
import { SHAPES } from '../../data/shapes';
import { sounds, speak } from '../../utils/audio';

const BINS = [
  { id: 'only_right', title: 'Only Right Angles', desc: 'Square corners only', color: 'var(--blue-bright)' },
  { id: 'right_and_smaller', title: 'Right & Smaller', desc: 'Square & narrow corners', color: 'var(--purple-light)' },
  { id: 'no_right', title: 'No Right Angles', desc: 'Wide & narrow corners', color: 'var(--coral)' }
];

const SHAPE_MAPPINGS = {
  square: 'only_right',
  rectangle: 'only_right',
  right_triangle: 'right_and_smaller',
  acute_triangle: 'no_right',
  obtuse_triangle: 'no_right',
  parallelogram: 'no_right',
  kite: 'no_right',
  pentagon: 'no_right',
  arrow: 'no_right'
};

export default function AngleSorter({ onComplete, addXP, audioEnabled }) {
  // We will sort these 6 shapes
  const [shapesToSort, setShapesToSort] = useState(() => {
    return SHAPES.filter(s => ['square', 'rectangle', 'right_triangle', 'acute_triangle', 'obtuse_triangle', 'parallelogram'].includes(s.id));
  });

  const [selectedShape, setSelectedShape] = useState(null);
  const [sortedMap, setSortedMap] = useState({}); // shapeId -> binId
  const [showFeedback, setShowFeedback] = useState(null); // 'correct' | 'wrong'

  const unsortedShapes = shapesToSort.filter(s => !sortedMap[s.id]);

  const handleShapeSelect = (shape) => {
    sounds.click();
    setSelectedShape(shape);
    speak(`You selected ${shape.name}. Which bin does it belong to?`, audioEnabled);
  };

  const handleBinSelect = (binId) => {
    if (!selectedShape) return;

    const correctBin = SHAPE_MAPPINGS[selectedShape.id];
    const isCorrect = binId === correctBin;

    if (isCorrect) {
      sounds.correct();
      addXP(15);
      setSortedMap(prev => ({ ...prev, [selectedShape.id]: binId }));
      setSelectedShape(null);
      setShowFeedback('correct');
      setTimeout(() => setShowFeedback(null), 800);
    } else {
      sounds.wrong();
      setShowFeedback('wrong');
      speak("Check the corners again! Does it have right angles, smaller angles, or both?", audioEnabled);
      setTimeout(() => setShowFeedback(null), 1200);
    }
  };

  const isSorterDone = unsortedShapes.length === 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '16px', position: 'relative' }}>
      <div className="simulate-tip">
        📦 <strong>Station C:</strong> Tap a shape card, then tap the correct classification bin to sort it!
      </div>

      {/* Unsorted Shape Pool */}
      {!isSorterDone && (
        <Card style={{ padding: '16px', width: '100%', maxWidth: '560px', background: 'rgba(255,255,255,0.03)' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '10px', textAlign: 'center', fontWeight: 'bold' }}>
            Choose a shape card to sort:
          </div>
          
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {unsortedShapes.map(s => {
              const isSelected = selectedShape?.id === s.id;
              return (
                <div 
                  key={s.id}
                  onClick={() => handleShapeSelect(s)}
                  style={{
                    padding: '6px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.06)',
                    border: isSelected ? '3px solid var(--gold)' : '1.5px solid rgba(255,255,255,0.1)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '75px',
                    height: '75px',
                    transition: 'transform 0.2s',
                    transform: isSelected ? 'scale(1.08)' : 'scale(1)'
                  }}
                >
                  <div style={{ width: '40px', height: '40px', pointerEvents: 'none' }}>
                    <ShapeSVG shape={s} scale={0.55} />
                  </div>
                  <span style={{ fontSize: '0.65rem', fontWeight: 'bold', marginTop: '2px' }}>{s.name}</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Sorting Bins */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', width: '100%', maxWidth: '560px' }}>
        {BINS.map(bin => {
          // Find shapes currently sorted into this bin
          const shapesInBin = shapesToSort.filter(s => sortedMap[s.id] === bin.id);

          return (
            <div 
              key={bin.id}
              onClick={() => selectedShape && handleBinSelect(bin.id)}
              style={{
                background: 'rgba(30, 30, 80, 0.45)',
                border: selectedShape ? `2px dashed ${bin.color}` : '1.5px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '12px 8px',
                textAlign: 'center',
                cursor: selectedShape ? 'pointer' : 'default',
                minHeight: '125px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'all 0.2s',
                transform: selectedShape ? 'scale(1.01)' : 'scale(1)',
                boxShadow: selectedShape ? `0 0 10px ${bin.color}22` : 'none'
              }}
            >
              <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: bin.color }}>{bin.title}</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '8px' }}>{bin.desc}</div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', width: '100%' }}>
                {shapesInBin.map(s => (
                  <div 
                    key={s.id}
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      fontSize: '0.7rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <span>📐</span>
                    <span>{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* correctness overlay inside sorter */}
      {showFeedback && (
        <div 
          style={{ 
            position: 'absolute', 
            inset: 0, 
            background: 'rgba(0,0,0,0.6)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            borderRadius: '16px',
            zIndex: 100
          }}
        >
          <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: showFeedback === 'correct' ? 'var(--green-light)' : 'var(--red-light)' }}>
            {showFeedback === 'correct' ? '✨ Placed Correctly!' : '❌ Try another bin!'}
          </div>
        </div>
      )}

      {isSorterDone && (
        <Button 
          onClick={onComplete} 
          variant="green" 
          className="btn-sm"
          style={{ marginTop: '8px', animation: 'bounceIn 0.5s ease' }}
        >
          Complete Station C!
        </Button>
      )}
    </div>
  );
}
