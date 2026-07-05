// ──────────────────────────────────────────────────
// Angle Math Utilities — Identifying Angles in Shapes
// ──────────────────────────────────────────────────

export function distance(p1, p2) {
  return Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
}

/**
 * Calculates the interior angle (in degrees) at a vertex defined by prev, curr, and next points.
 * Returns a value between 0 and 180 degrees.
 */
export function calculateInteriorAngle(prev, curr, next) {
  const v1 = [prev[0] - curr[0], prev[1] - curr[1]];
  const v2 = [next[0] - curr[0], next[1] - curr[1]];

  const dot = v1[0] * v2[0] + v1[1] * v2[1];
  const mag1 = Math.hypot(v1[0], v1[1]);
  const mag2 = Math.hypot(v2[0], v2[1]);

  if (mag1 === 0 || mag2 === 0) return 0;
  
  const cosTheta = Math.max(-1, Math.min(1, dot / (mag1 * mag2)));
  return Math.acos(cosTheta) * (180 / Math.PI);
}

/**
 * Classifies an angle based on a degree value with a small tolerance for right angles.
 */
export function classifyAngle(deg) {
  if (deg >= 88.5 && deg <= 91.5) return 'right';
  if (deg < 88.5) return 'smaller';
  return 'greater';
}

/**
 * Find the nearest vertex on a shape given pointer coordinates and a snap distance.
 */
export function findNearestVertex(point, shape, snapDistance = 24) {
  let nearest = null;
  let minDistance = Infinity;

  shape.vertices.forEach(v => {
    const d = distance(point, v.point);
    if (d < snapDistance && d < minDistance) {
      minDistance = d;
      nearest = v;
    }
  });

  return nearest;
}

/**
 * Gets the rotation (in degrees) to align the horizontal axis with one of the edges from the vertex.
 */
export function getSnappingRotation(vertexId, shape) {
  const vIndex = shape.vertices.findIndex(v => v.id === vertexId);
  if (vIndex === -1) return 0;

  const curr = shape.vertices[vIndex].point;
  
  // Previous and next points
  const prevIndex = (vIndex - 1 + shape.vertices.length) % shape.vertices.length;
  const nextIndex = (vIndex + 1) % shape.vertices.length;
  
  const prev = shape.vertices[prevIndex].point;
  const next = shape.vertices[nextIndex].point;

  // Let's find vectors from curr to prev and curr to next
  const v1 = [prev[0] - curr[0], prev[1] - curr[1]];
  const v2 = [next[0] - curr[0], next[1] - curr[1]];

  // We can choose the vector that is closer to the current pointer/tester angle,
  // or simply snap to the first edge (from curr to next). Snapping to v2 (curr -> next) is standard.
  const angleRad = Math.atan2(v2[1], v2[0]);
  return angleRad * (180 / Math.PI);
}
