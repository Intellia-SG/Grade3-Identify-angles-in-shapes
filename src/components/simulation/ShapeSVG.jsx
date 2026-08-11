import React from 'react';

export default function ShapeSVG({ 
  shape, 
  highlightedVertexId = null, 
  vertexColors = {}, // Map of vertexId -> color (e.g., 'right': 'blue', 'smaller': 'gold', 'greater': 'coral')
  onVertexClick = null,
  scale = 1.0,
  className = '',
  style = {}
}) {
  if (!shape) return null;

  // Convert coordinate points to standard polygon point string
  const pointsString = shape.points.map(p => p.join(',')).join(' ');

  return (
    <svg 
      viewBox="0 0 200 200" 
      className={`shape-svg-canvas ${className}`}
      style={{ 
        width: '100%', 
        height: '100%', 
        maxWidth: '320px',
        maxHeight: '320px',
        transform: `scale(${scale})`, 
        transition: 'transform 0.3s ease',
        overflow: 'visible',
        ...style 
      }}
    >
      {/* Glow shadow under the shape */}
      <polygon 
        points={pointsString} 
        fill="rgba(255, 255, 255, 0.03)" 
        stroke="rgba(255, 255, 255, 0.05)" 
        strokeWidth="6" 
      />

      {/* Main shape body */}
      <polygon 
        points={pointsString} 
        fill="rgba(99, 102, 241, 0.15)" 
        stroke="var(--purple-light)" 
        strokeWidth="4"
        strokeLinejoin="round" 
      />

      {/* Vertex hotspots */}
      {shape.vertices.map((v) => {
        const isHighlighted = v.id === highlightedVertexId;
        const color = vertexColors[v.id] || 'white';
        const hasColor = !!vertexColors[v.id];

        return (
          <g key={v.id} style={{ cursor: onVertexClick ? 'pointer' : 'default' }}>
            {/* Outer halo */}
            {(isHighlighted || hasColor) && (
              <circle
                cx={v.point[0]}
                cy={v.point[1]}
                r={isHighlighted ? 16 : 12}
                fill="none"
                stroke={color}
                strokeWidth="2.5"
                className="pulse"
              />
            )}

            {/* Tap target circle */}
            <circle
              cx={v.point[0]}
              cy={v.point[1]}
              r="8.5"
              fill={color}
              stroke="var(--bg-dark)"
              strokeWidth="2"
              onClick={() => onVertexClick && onVertexClick(v)}
            />

            {/* Label identifier */}
            <text
              x={v.point[0]}
              y={v.point[1] - 14}
              fill="rgba(255, 255, 255, 0.95)"
              fontSize="14"
              fontWeight="bold"
              textAnchor="middle"
              pointerEvents="none"
            >
              {v.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
