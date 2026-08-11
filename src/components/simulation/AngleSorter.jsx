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
  const shapesToSort = SHAPES.filter(s => ['square', 'rectangle', 'right_triangle', 'acute_triangle', 'obtuse_triangle', 'parallelogram'].includes(s.id));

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
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '20px', position: 'relative' }}>
      <div className="simulate-tip">
        📦 <strong>Station C:</strong> Tap a shape card, then tap the correct classification bin to sort it!
      </div>

      {/* Unsorted Shape Pool */}
      {!isSorterDone && (
        <Card style={{ padding: '20px', width: '100%', maxWidth: '680px', background: 'rgba(255,255,255,0.03)' }}>
          <div style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '14px', textAlign: 'center', fontWeight: 'bold' }}>
            Choose a shape card to sort:
          </div>
          
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {unsortedShapes.map(s => {
              const isSelected = selectedShape?.id === s.id;
              return (
                <div 
                  key={s.id}
                  onClick={() => handleShapeSelect(s)}
                  style={{
                    padding: '8px',
                    borderRadius: '16px',
                    background: 'rgba(255,255,255,0.06)',
                    border: isSelected ? '3px solid var(--gold)' : '1.5px solid rgba(255,255,255,0.12)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100px',
                    height: '100px',
                    transition: 'transform 0.2s',
                    transform: isSelected ? 'scale(1.08)' : 'scale(1)'
                  }}
                >
                  <div style={{ width: '60px', height: '60px' }}>
                    <ShapeSVG shape={s} style={{ maxWidth: '60px', maxHeight: '60px' }} />
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold', marginTop: '4px', textAlign: 'center' }}>
                    {s.name}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Classification Bins */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', width: '100%', maxWidth: '680px' }}>
        {BINS.map(bin => {
          const sortedInBin = shapesToSort.filter(s => sortedMap[s.id] === bin.id);
          const isTargetBin = selectedShape !== null;

          return (
            <div
              key={bin.id}
              onClick={() => handleBinSelect(bin.id)}
              style={{
                background: 'rgba(18, 18, 58, 0.85)',
                border: `2px dashed ${bin.color}`,
                borderRadius: '20px',
                padding: '18px 12px',
                minHeight: '170px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: isTargetBin ? 'pointer' : 'default',
                transition: 'all 0.2s',
                boxShadow: isTargetBin ? '0 4px 16px rgba(0,0,0,0.3)' : 'none'
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 'bold', color: bin.color, textAlign: 'center', marginBottom: '4px' }}>
                {bin.title}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '12px', textAlign: 'center', fontWeight: '600' }}>
                {bin.desc}
              </div>

              {/* Shapes sorted in this bin */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
                {sortedInBin.map(s => (
                  <div 
                    key={s.id}
                    style={{
                      padding: '4px 10px',
                      background: 'rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      fontSize: '0.85rem',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      animation: 'popIn 0.3s ease'
                    }}
                  >
                    <span>✓</span> {s.name}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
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

      {/* Completion trigger */}
      {isSorterDone && (
        <Button 
          onClick={onComplete} 
          variant="green" 
          className="btn-lg"
          style={{ marginTop: '12px', animation: 'bounceIn 0.5s ease' }}
        >
          Complete Station C! 🎉
        </Button>
      )}
    </div>
  );
}
