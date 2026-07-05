// ──────────────────────────────────────────────────
// Shapes Data — Identifying Angles in Shapes
// ──────────────────────────────────────────────────

export const SHAPES = [
  {
    id: 'square',
    name: 'Square',
    points: [[40, 40], [160, 40], [160, 160], [40, 160]],
    vertices: [
      { id: 'v1', point: [40, 40], angleType: 'right', label: 'A' },
      { id: 'v2', point: [160, 40], angleType: 'right', label: 'B' },
      { id: 'v3', point: [160, 160], angleType: 'right', label: 'C' },
      { id: 'v4', point: [40, 160], angleType: 'right', label: 'D' }
    ]
  },
  {
    id: 'rectangle',
    name: 'Rectangle',
    points: [[20, 50], [180, 50], [180, 150], [20, 150]],
    vertices: [
      { id: 'v1', point: [20, 50], angleType: 'right', label: 'A' },
      { id: 'v2', point: [180, 50], angleType: 'right', label: 'B' },
      { id: 'v3', point: [180, 150], angleType: 'right', label: 'C' },
      { id: 'v4', point: [20, 150], angleType: 'right', label: 'D' }
    ]
  },
  {
    id: 'right_triangle',
    name: 'Right Triangle',
    points: [[40, 40], [160, 160], [40, 160]],
    vertices: [
      { id: 'v1', point: [40, 40], angleType: 'smaller', label: 'A' },
      { id: 'v2', point: [160, 160], angleType: 'smaller', label: 'B' },
      { id: 'v3', point: [40, 160], angleType: 'right', label: 'C' }
    ]
  },
  {
    id: 'obtuse_triangle',
    name: 'Obtuse Triangle',
    points: [[20, 140], [180, 140], [70, 60]],
    vertices: [
      { id: 'v1', point: [20, 140], angleType: 'smaller', label: 'A' },
      { id: 'v2', point: [180, 140], angleType: 'smaller', label: 'B' },
      { id: 'v3', point: [70, 60], angleType: 'greater', label: 'C' }
    ]
  },
  {
    id: 'acute_triangle',
    name: 'Acute Triangle',
    points: [[100, 30], [35, 145], [165, 145]],
    vertices: [
      { id: 'v1', point: [100, 30], angleType: 'smaller', label: 'A' },
      { id: 'v2', point: [35, 145], angleType: 'smaller', label: 'B' },
      { id: 'v3', point: [165, 145], angleType: 'smaller', label: 'C' }
    ]
  },
  {
    id: 'arrow',
    name: 'Chevron Arrow',
    points: [[100, 30], [180, 130], [100, 95], [20, 130]],
    vertices: [
      { id: 'v1', point: [100, 30], angleType: 'smaller', label: 'A' },
      { id: 'v2', point: [180, 130], angleType: 'smaller', label: 'B' },
      { id: 'v3', point: [100, 95], angleType: 'greater', label: 'C' },
      { id: 'v4', point: [20, 130], angleType: 'smaller', label: 'D' }
    ]
  },
  {
    id: 'kite',
    name: 'Kite Shape',
    points: [[100, 20], [170, 80], [100, 180], [30, 80]],
    vertices: [
      { id: 'v1', point: [100, 20], angleType: 'smaller', label: 'A' },
      { id: 'v2', point: [170, 80], angleType: 'greater', label: 'B' },
      { id: 'v3', point: [100, 180], angleType: 'smaller', label: 'C' },
      { id: 'v4', point: [30, 80], angleType: 'greater', label: 'D' }
    ]
  },
  {
    id: 'parallelogram',
    name: 'Parallelogram',
    points: [[60, 50], [180, 50], [140, 150], [20, 150]],
    vertices: [
      { id: 'v1', point: [60, 50], angleType: 'smaller', label: 'A' },
      { id: 'v2', point: [180, 50], angleType: 'greater', label: 'B' },
      { id: 'v3', point: [140, 150], angleType: 'smaller', label: 'C' },
      { id: 'v4', point: [20, 150], angleType: 'greater', label: 'D' }
    ]
  },
  {
    id: 'trapezium',
    name: 'Right Trapezium',
    points: [[40, 50], [160, 50], [120, 150], [40, 150]],
    vertices: [
      { id: 'v1', point: [40, 50], angleType: 'right', label: 'A' },
      { id: 'v2', point: [160, 50], angleType: 'smaller', label: 'B' },
      { id: 'v3', point: [120, 150], angleType: 'greater', label: 'C' },
      { id: 'v4', point: [40, 150], angleType: 'right', label: 'D' }
    ]
  },
  {
    id: 'pentagon',
    name: 'Pentagon',
    points: [[100, 30], [175, 85], [146, 160], [54, 160], [25, 85]],
    vertices: [
      { id: 'v1', point: [100, 30], angleType: 'greater', label: 'A' },
      { id: 'v2', point: [175, 85], angleType: 'greater', label: 'B' },
      { id: 'v3', point: [146, 160], angleType: 'greater', label: 'C' },
      { id: 'v4', point: [54, 160], angleType: 'greater', label: 'D' },
      { id: 'v5', point: [25, 85], angleType: 'greater', label: 'E' }
    ]
  }
];

export function getShapeById(id) {
  return SHAPES.find(s => s.id === id) || null;
}
