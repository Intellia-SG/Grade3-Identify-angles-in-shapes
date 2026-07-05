import React, { useMemo } from 'react';

const ANGLE_SYMBOLS = ['∠', '∟', '⊿', '⬠', '▱', '⛛', '⬡', '⧖', '⧗', '⧓'];

export default function FloatingNumbers() {
  const items = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      const char = ANGLE_SYMBOLS[i % ANGLE_SYMBOLS.length];
      const left = Math.random() * 95; // percent
      const delay = Math.random() * 15; // seconds
      const duration = 15 + Math.random() * 15; // seconds
      const size = 1.8 + Math.random() * 2.5; // rem
      return { id: i, char, left, delay, duration, size };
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
          }}
        >
          {item.char}
        </span>
      ))}
    </div>
  );
}
