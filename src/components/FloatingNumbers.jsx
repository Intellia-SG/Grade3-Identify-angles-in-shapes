import React, { useMemo } from 'react';

const FLOATING_ITEMS = [
  '90°', '180°', '360°', '45°', '90', '180', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 
  '∠90°', '∟90°', '360°', '270°', '60°', '30°', '∠', '∟', '⊿'
];

const COLORS = [
  'rgba(255, 213, 79, 0.16)',   // Gold
  'rgba(129, 199, 132, 0.16)',  // Green
  'rgba(149, 117, 205, 0.16)',  // Purple
  'rgba(100, 181, 246, 0.16)',  // Blue
  'rgba(255, 138, 101, 0.16)'   // Coral
];

export default function FloatingNumbers() {
  const items = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => {
      const char = FLOATING_ITEMS[i % FLOATING_ITEMS.length];
      const left = Math.random() * 92; // percent
      const delay = Math.random() * 12; // seconds
      const duration = 12 + Math.random() * 16; // seconds
      const size = 1.8 + Math.random() * 1.8; // rem
      const color = COLORS[i % COLORS.length];
      return { id: i, char, left, delay, duration, size, color };
    });
  }, []);

  return (
    <div className="floating-numbers" aria-hidden="true">
      {items.map(item => (
        <span
          key={item.id}
          className="floating-number"
          style={{
            left: `${item.left}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            fontSize: `${item.size}rem`,
            color: item.color
          }}
        >
          {item.char}
        </span>
      ))}
    </div>
  );
}
