// ──────────────────────────────────────────────────
// Question Bank — Identifying Angles in Shapes
// ──────────────────────────────────────────────────

import { SHAPES } from './shapes.js';

// Helper to shuffle array (useful for randomizing options/questions)
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Generate the 100-question bank
function buildQuestionBank() {
  const bank = [];

  // WORLD 1: Kite Corner (World Index 0, easy right angles)
  const w1Data = [
    {
      id: 'w1_q1',
      world: 0,
      type: 'count_right',
      questionText: 'Look at the square paper Mei Ling has. How many right angles does a square have?',
      visual: 'shape',
      shapeId: 'square',
      options: ['2', '3', '4', '5'],
      correctAnswer: '4',
      hint1: 'A square has 4 sides and all of its corners are perfectly square.',
      hint2: 'A right angle looks like a perfect corner of a sheet of paper. All 4 are right angles.',
      explanation: 'A square has 4 square corners, which means it has 4 right angles.'
    },
    {
      id: 'w1_q2',
      world: 0,
      type: 'count_right',
      questionText: 'A rectangle represents a glass window pane in Mei Ling\'s HDB flat. How many right angles does a rectangle have?',
      visual: 'shape',
      shapeId: 'rectangle',
      options: ['2', '3', '4', '6'],
      correctAnswer: '4',
      hint1: 'Just like a square, all corners of a rectangle are perpendicular.',
      hint2: 'A rectangle has 4 corners, and every single one is a square corner (right angle).',
      explanation: 'A rectangle is a 4-sided shape with 4 right angles.'
    },
    {
      id: 'w1_q3',
      world: 0,
      type: 'classify_highlighted',
      questionText: 'Mei Ling points at Corner C of this Right Triangle. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'right_triangle',
      highlightVertex: 'v3', // [40, 160] (the right angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Right angle',
      hint1: 'Look at Corner C. Use the corner of a paper to test it.',
      hint2: 'It forms a perfect square corner. That is a right angle.',
      explanation: 'Corner C of the right triangle matches the right-angle tester exactly, so it is a right angle.'
    },
    {
      id: 'w1_q4',
      world: 0,
      type: 'word_problem',
      questionText: 'Ahmad folds a piece of paper in half, and then in half again. He opens it and looks at the crease lines. How many right angles do the intersecting creases form at the center?',
      visual: 'text_only',
      options: ['1', '2', '3', '4'],
      correctAnswer: '4',
      hint1: 'The two crease lines cross each other perpendicular to form a plus symbol (+).',
      hint2: 'There are four corners around the intersection point. Each is a square corner.',
      explanation: 'Folding twice creates two lines that meet at perpendicular angles. There are 4 right angles formed at the center.'
    },
    {
      id: 'w1_q5',
      world: 0,
      type: 'count_right',
      questionText: 'How many right angles are there in this Right Triangle?',
      visual: 'shape',
      shapeId: 'right_triangle',
      options: ['0', '1', '2', '3'],
      correctAnswer: '1',
      hint1: 'Only one of the corners in a right triangle is a perfect square corner.',
      hint2: 'Corner C is a right angle. The other two corners are smaller.',
      explanation: 'A right triangle has exactly 1 right angle, and the other 2 angles are smaller than a right angle.'
    },
    {
      id: 'w1_q6',
      world: 0,
      type: 'classify_highlighted',
      questionText: 'Look at Corner A of the square shape. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'square',
      highlightVertex: 'v1',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Right angle',
      hint1: 'Every corner of a square has the same shape.',
      hint2: 'All corners in a square are right angles.',
      explanation: 'All 4 corners of a square are right angles.'
    },
    {
      id: 'w1_q7',
      world: 0,
      type: 'classify_highlighted',
      questionText: 'Look at Corner B of the rectangle. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'rectangle',
      highlightVertex: 'v2',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Right angle',
      hint1: 'A rectangle has four equal square corners.',
      hint2: 'A square corner is a right angle.',
      explanation: 'Corner B of a rectangle is a right angle.'
    },
    {
      id: 'w1_q8',
      world: 0,
      type: 'word_problem',
      questionText: 'Priya draws a capital letter "L". How many right angles does the letter "L" have?',
      visual: 'text_only',
      options: ['0', '1', '2', '3'],
      correctAnswer: '1',
      hint1: 'The letter "L" consists of a vertical line and a horizontal line meeting at the bottom.',
      hint2: 'They meet to form a perfect square corner, which is one right angle.',
      explanation: 'The letter "L" has exactly 1 right angle where the two lines meet.'
    },
    {
      id: 'w1_q9',
      world: 0,
      type: 'true_false',
      questionText: 'True or False: A standard post card from Singapore Post has exactly four right angles.',
      visual: 'text_only',
      options: ['True', 'False'],
      correctAnswer: 'True',
      hint1: 'What shape is a post card? It is a rectangle.',
      hint2: 'A rectangle has 4 corners, all of which are right angles.',
      explanation: 'True! A post card is rectangular, so it has 4 right angles.'
    },
    {
      id: 'w1_q10',
      world: 0,
      type: 'word_problem',
      questionText: 'Muthu looks at a chess board. A chess board is a square. How many right angles does a chess board have?',
      visual: 'text_only',
      options: ['2', '4', '8', '64'],
      correctAnswer: '4',
      hint1: 'We are looking at the overall outer shape of the chess board, which is a square.',
      hint2: 'A square has 4 corners. Each corner is a right angle.',
      explanation: 'The outer border of the board has 4 corners, which are 4 right angles.'
    }
  ];

  // WORLD 2: Playground Path (World Index 1, right angles medium)
  const w2Data = [
    {
      id: 'w2_q1',
      world: 1,
      type: 'count_right',
      questionText: 'Look at the Right Trapezium. How many right angles are there in a right trapezium?',
      visual: 'shape',
      shapeId: 'trapezium',
      options: ['0', '1', '2', '3'],
      correctAnswer: '2',
      hint1: 'Look at Corners A and D. Do they form perfect square corners?',
      hint2: 'Yes, both A and D are right angles. Corner B is smaller and Corner C is greater.',
      explanation: 'A Right Trapezium has exactly 2 right angles (at vertices A and D).'
    },
    {
      id: 'w2_q2',
      world: 1,
      type: 'word_problem',
      questionText: 'A playground swing set has a frame that forms a triangle. If it has no square corners, how many right angles does it have?',
      visual: 'text_only',
      options: ['0', '1', '2', '3'],
      correctAnswer: '0',
      hint1: 'A right angle is a square corner.',
      hint2: 'If there are no square corners, there are 0 right angles.',
      explanation: 'No square corners means there are zero right angles.'
    },
    {
      id: 'w2_q3',
      world: 1,
      type: 'classify_highlighted',
      questionText: 'Look at Corner D of the Right Trapezium. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'trapezium',
      highlightVertex: 'v4', // [40, 150] (right angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Right angle',
      hint1: 'Look at the corner at the bottom-left of the shape. Is it perpendicular?',
      hint2: 'Yes, it makes a perfect square corner, which is a right angle.',
      explanation: 'Corner D of a right trapezium is a right angle.'
    },
    {
      id: 'w2_q4',
      world: 1,
      type: 'word_problem',
      questionText: 'Raju is walking on a tiled path in the playground. Each tile is a regular pentagon (5 sides, all angles equal but greater than 90). How many right angles does a regular pentagon tile have?',
      visual: 'text_only',
      options: ['0', '1', '3', '5'],
      correctAnswer: '0',
      hint1: 'Each angle of a regular pentagon is wider than a right angle.',
      hint2: 'Since all angles are greater than a right angle, none of them are right angles.',
      explanation: 'A regular pentagon has no right angles; all 5 of its angles are greater than a right angle.'
    },
    {
      id: 'w2_q5',
      world: 1,
      type: 'classify_highlighted',
      questionText: 'Look at Corner A of the Right Trapezium. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'trapezium',
      highlightVertex: 'v1',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Right angle',
      hint1: 'Use your right-angle tester on Corner A.',
      hint2: 'It fits the tester exactly, forming a right angle.',
      explanation: 'Corner A is perpendicular, so it is a right angle.'
    },
    {
      id: 'w2_q6',
      world: 1,
      type: 'word_problem',
      questionText: 'Mei Ling looks at the metal slides. The ladder meets the ground to form an angle that is narrower than a square corner. Is this angle a right angle?',
      visual: 'text_only',
      options: ['Yes, it is a right angle', 'No, it is smaller than a right angle', 'No, it is greater than a right angle'],
      correctAnswer: 'No, it is smaller than a right angle',
      hint1: 'Narrower than a square corner means it is less than 90 degrees.',
      hint2: 'Angles smaller than 90 degrees are smaller than a right angle.',
      explanation: 'An angle that is narrower than a square corner is smaller than a right angle.'
    },
    {
      id: 'w2_q7',
      world: 1,
      type: 'true_false',
      questionText: 'True or False: An ordinary triangle can have at most one right angle.',
      visual: 'text_only',
      options: ['True', 'False'],
      correctAnswer: 'True',
      hint1: 'Try to draw a triangle with two right angles. Can the lines meet to form a closed shape?',
      hint2: 'No, if a triangle has two right angles, the sides would go straight up and never meet. So, it can only have at most one.',
      explanation: 'True! A triangle can only have at most one right angle. If it had two, the sides would be parallel and it wouldn\'t close.'
    },
    {
      id: 'w2_q8',
      world: 1,
      type: 'word_problem',
      questionText: 'Li Xuan is sitting on a rectangular bench in the park. How many right angles does the bench seat have?',
      visual: 'text_only',
      options: ['2', '4', '6', '8'],
      correctAnswer: '4',
      hint1: 'A bench seat is a flat rectangle.',
      hint2: 'A rectangle always has exactly 4 right angles.',
      explanation: 'The rectangular seat has 4 square corners, which are 4 right angles.'
    },
    {
      id: 'w2_q9',
      world: 1,
      type: 'word_problem',
      questionText: 'A square-shaped notice board has its corners checked. How many right angles does the board have?',
      visual: 'text_only',
      options: ['1', '2', '3', '4'],
      correctAnswer: '4',
      hint1: 'A square has 4 corners, and they are all square corners.',
      hint2: 'Four right angles.',
      explanation: 'A square notice board has 4 right angles.'
    },
    {
      id: 'w2_q10',
      world: 1,
      type: 'word_problem',
      questionText: 'A standard stop sign has 8 sides (octagon). If none of the corners are square corners, how many right angles are on a stop sign?',
      visual: 'text_only',
      options: ['0', '2', '4', '8'],
      correctAnswer: '0',
      hint1: 'A regular stop sign has angles that are all obtuse (wider than 90 degrees).',
      hint2: 'Since none are square corners, there are 0 right angles.',
      explanation: 'All angles on a regular octagon stop sign are greater than a right angle, so it has 0 right angles.'
    }
  ];

  // WORLD 3: Void Deck Windows (World Index 2, smaller angles easy)
  const w3Data = [
    {
      id: 'w3_q1',
      world: 2,
      type: 'classify_highlighted',
      questionText: 'Look at Corner A of this Right Triangle. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'right_triangle',
      highlightVertex: 'v1', // [40, 40] (smaller angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Smaller than a right angle',
      hint1: 'Use your right-angle tester. Is Corner A narrower than the tester?',
      hint2: 'Yes, it is narrower, meaning it fits inside the corner of the tester. It is smaller than a right angle.',
      explanation: 'Corner A is an acute angle, which is smaller than a right angle.'
    },
    {
      id: 'w3_q2',
      world: 2,
      type: 'count_smaller',
      questionText: 'How many angles in a Right Triangle are smaller than a right angle?',
      visual: 'shape',
      shapeId: 'right_triangle',
      options: ['0', '1', '2', '3'],
      correctAnswer: '2',
      hint1: 'A right triangle has 1 right angle (Corner C). What about the other 2?',
      hint2: 'Both Corner A and Corner B are narrower than a right angle.',
      explanation: 'A right triangle has 1 right angle and 2 angles smaller than a right angle.'
    },
    {
      id: 'w3_q3',
      world: 2,
      type: 'classify_highlighted',
      questionText: 'Look at Corner B of this Right Triangle. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'right_triangle',
      highlightVertex: 'v2',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Smaller than a right angle',
      hint1: 'Test Corner B. It is narrower than a perfect square corner.',
      hint2: 'Narrow corners are smaller than a right angle.',
      explanation: 'Corner B of the right triangle is smaller than a right angle.'
    },
    {
      id: 'w3_q4',
      world: 2,
      type: 'word_problem',
      questionText: 'Emma has a letter "V" sticker on her notebook. What type of angle is formed at the bottom point where the two lines of "V" meet?',
      visual: 'text_only',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Smaller than a right angle',
      hint1: 'Think about how narrow the letter "V" is at its bottom corner.',
      hint2: 'It is narrower than a square corner, so it is smaller than a right angle.',
      explanation: 'The letter "V" forms a sharp, narrow corner which is smaller than a right angle.'
    },
    {
      id: 'w3_q5',
      world: 2,
      type: 'count_smaller',
      questionText: 'Look at the Acute Triangle. How many angles in an acute triangle are smaller than a right angle?',
      visual: 'shape',
      shapeId: 'acute_triangle',
      options: ['1', '2', '3', '0'],
      correctAnswer: '3',
      hint1: 'An acute triangle has three narrow corners.',
      hint2: 'All three corners are smaller than a right angle.',
      explanation: 'An acute triangle has 3 angles, and all 3 are smaller than a right angle.'
    },
    {
      id: 'w3_q6',
      world: 2,
      type: 'classify_highlighted',
      questionText: 'Look at Corner B of this Acute Triangle. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'acute_triangle',
      highlightVertex: 'v2',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Smaller than a right angle',
      hint1: 'Test Corner B. Is it narrower than a square corner?',
      hint2: 'Yes, it is smaller than a right angle.',
      explanation: 'Corner B of an acute triangle is smaller than a right angle.'
    },
    {
      id: 'w3_q7',
      world: 2,
      type: 'word_problem',
      questionText: 'Raju draws a star. All the points of the star are very sharp and narrow. What type of angles are these outer points?',
      visual: 'text_only',
      options: ['Right angles', 'Smaller than right angles', 'Greater than right angles'],
      correctAnswer: 'Smaller than right angles',
      hint1: 'Sharp points are narrow corners.',
      hint2: 'Narrow corners are smaller than a right angle.',
      explanation: 'The tips of a star are narrow (acute), which means they are smaller than right angles.'
    },
    {
      id: 'w3_q8',
      world: 2,
      type: 'true_false',
      questionText: 'True or False: An angle smaller than a right angle is also called an acute angle.',
      visual: 'text_only',
      options: ['True', 'False'],
      correctAnswer: 'True',
      hint1: 'Think of the definition of an acute angle in maths.',
      hint2: 'Yes, acute means smaller than 90 degrees (right angle).',
      explanation: 'True! An angle smaller than a right angle is called an acute angle.'
    },
    {
      id: 'w3_q9',
      world: 2,
      type: 'classify_highlighted',
      questionText: 'Look at Corner A of this Acute Triangle. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'acute_triangle',
      highlightVertex: 'v1',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Smaller than a right angle',
      hint1: 'Test the top corner of the triangle. Is it narrower than a square corner?',
      hint2: 'It is smaller than a right angle.',
      explanation: 'All angles in an acute triangle are smaller than a right angle.'
    },
    {
      id: 'w3_q10',
      world: 2,
      type: 'word_problem',
      questionText: 'Mei Ling folds a corner of a paper. The folded corner forms an angle that is narrower than a right angle. What type of angle is this?',
      visual: 'text_only',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Smaller than a right angle',
      hint1: 'Narrower than a right angle means it has a smaller opening.',
      hint2: 'Smaller than a right angle.',
      explanation: 'An angle narrower than a square corner is smaller than a right angle.'
    }
  ];

  // WORLD 4: Hawker Centre Tables (World Index 3, greater angles easy)
  const w4Data = [
    {
      id: 'w4_q1',
      world: 3,
      type: 'classify_highlighted',
      questionText: 'Look at Corner C of this Obtuse Triangle. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'obtuse_triangle',
      highlightVertex: 'v3', // [70, 60] (greater angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Greater than a right angle',
      hint1: 'Look at how wide Corner C opens. Is it wider than the square corner of the tester?',
      hint2: 'Yes, it is wider, so it is greater than a right angle.',
      explanation: 'Corner C is an obtuse angle, which is greater than a right angle.'
    },
    {
      id: 'w4_q2',
      world: 3,
      type: 'count_greater',
      questionText: 'How many angles in an Obtuse Triangle are greater than a right angle?',
      visual: 'shape',
      shapeId: 'obtuse_triangle',
      options: ['0', '1', '2', '3'],
      correctAnswer: '1',
      hint1: 'An obtuse triangle has one wide corner. The other two corners are narrow.',
      hint2: 'Only Corner C is wider than a right angle.',
      explanation: 'An obtuse triangle has exactly 1 angle greater than a right angle (and 2 angles smaller than a right angle).'
    },
    {
      id: 'w4_q3',
      world: 3,
      type: 'classify_highlighted',
      questionText: 'Look at Corner B of the Parallelogram. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'parallelogram',
      highlightVertex: 'v2', // [180, 50] (greater angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Greater than a right angle',
      hint1: 'Look at Corner B. Is it wider or narrower than a square corner?',
      hint2: 'It opens wider, so it is greater than a right angle.',
      explanation: 'Corner B of the parallelogram is greater than a right angle.'
    },
    {
      id: 'w4_q4',
      world: 3,
      type: 'word_problem',
      questionText: 'A hexagonal plate at the Hawker Centre has 6 corners. If each corner is wider than a square corner, how many of its angles are greater than a right angle?',
      visual: 'text_only',
      options: ['2', '4', '6', '0'],
      correctAnswer: '6',
      hint1: 'A hexagon has 6 corners.',
      hint2: 'If each corner is wider, then all 6 are greater than a right angle.',
      explanation: 'All 6 corners of a regular hexagon are obtuse, which means they are greater than right angles.'
    },
    {
      id: 'w4_q5',
      world: 3,
      type: 'classify_highlighted',
      questionText: 'Look at Corner D of the Parallelogram. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'parallelogram',
      highlightVertex: 'v4', // [20, 150] (greater angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Greater than a right angle',
      hint1: 'Test Corner D. Does it open wider than a right angle?',
      hint2: 'Yes, it is greater than a right angle.',
      explanation: 'Corner D of a parallelogram is greater than a right angle.'
    },
    {
      id: 'w4_q6',
      world: 3,
      type: 'word_problem',
      questionText: 'Emma opens her laptop. The screen forms a wide angle with the keyboard, wider than a square corner. What type of angle is this?',
      visual: 'text_only',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Greater than a right angle',
      hint1: 'Wider than a square corner is an obtuse angle.',
      hint2: 'An angle wider than 90 degrees is greater than a right angle.',
      explanation: 'An angle wider than a square corner is greater than a right angle.'
    },
    {
      id: 'w4_q7',
      world: 3,
      type: 'count_greater',
      questionText: 'How many angles in this Parallelogram are greater than a right angle?',
      visual: 'shape',
      shapeId: 'parallelogram',
      options: ['0', '1', '2', '4'],
      correctAnswer: '2',
      hint1: 'Compare the four corners. Two are sharp (smaller) and two are wide (greater).',
      hint2: 'Corners B and D are wide. So there are 2.',
      explanation: 'A parallelogram has 2 angles smaller than a right angle and 2 angles greater than a right angle.'
    },
    {
      id: 'w4_q8',
      world: 3,
      type: 'true_false',
      questionText: 'True or False: An angle greater than a right angle is also called an obtuse angle (when it is less than a straight line).',
      visual: 'text_only',
      options: ['True', 'False'],
      correctAnswer: 'True',
      hint1: 'Obtuse means between 90 and 180 degrees.',
      hint2: 'Yes, it is wider than a right angle, so it is true.',
      explanation: 'True! An angle that is wider than a right angle but less than a straight line is called an obtuse angle.'
    },
    {
      id: 'w4_q9',
      world: 3,
      type: 'classify_highlighted',
      questionText: 'Look at Corner C of this Right Trapezium. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'trapezium',
      highlightVertex: 'v3', // [120, 150] (greater angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Greater than a right angle',
      hint1: 'Test Corner C (bottom-right). Is it wider than a square corner?',
      hint2: 'Yes, it opens wider, so it is greater than a right angle.',
      explanation: 'Corner C is an obtuse angle, which is greater than a right angle.'
    },
    {
      id: 'w4_q10',
      world: 3,
      type: 'word_problem',
      questionText: 'Muthu looks at an open book lying flat. The pages meet to form a wide corner that is wider than a square corner. What type of angle is this?',
      visual: 'text_only',
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Greater than a right angle',
      hint1: 'Wider than a square corner means greater.',
      hint2: 'Greater than a right angle.',
      explanation: 'Since the pages open wider than a right angle, the angle is greater than a right angle.'
    }
  ];

  // WORLD 5: Garden City Park (World Index 4, comparing angles)
  const w5Data = [
    {
      id: 'w5_q1',
      world: 4,
      type: 'compare',
      questionText: 'Which shape has MORE right angles?',
      visual: 'shape_compare',
      shapeIdA: 'square',
      shapeIdB: 'right_triangle',
      options: ['Square', 'Right Triangle', 'They have the same number'],
      correctAnswer: 'Square',
      hint1: 'Count the right angles in both. A square has 4. A right triangle has 1.',
      hint2: '4 is more than 1, so the square has more.',
      explanation: 'A square has 4 right angles, while a right triangle has only 1 right angle.'
    },
    {
      id: 'w5_q2',
      world: 4,
      type: 'compare',
      questionText: 'Which shape has MORE angles that are smaller than a right angle?',
      visual: 'shape_compare',
      shapeIdA: 'rectangle',
      shapeIdB: 'acute_triangle',
      options: ['Rectangle', 'Acute Triangle', 'They have the same number'],
      correctAnswer: 'Acute Triangle',
      hint1: 'A rectangle has 0 angles smaller than a right angle (all are 4 right angles). An acute triangle has 3 smaller angles.',
      hint2: '3 is more than 0.',
      explanation: 'An acute triangle has 3 angles smaller than a right angle, whereas a rectangle has 0.'
    },
    {
      id: 'w5_q3',
      world: 4,
      type: 'classify_highlighted',
      questionText: 'Look at Corner B of this Right Trapezium. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'trapezium',
      highlightVertex: 'v2', // [160, 50] (smaller angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Smaller than a right angle',
      hint1: 'Look at Corner B (top-right). Is it wider or narrower than a square corner?',
      hint2: 'It is narrower, so it is smaller than a right angle.',
      explanation: 'Corner B of the right trapezium is smaller than a right angle.'
    },
    {
      id: 'w5_q4',
      world: 4,
      type: 'word_problem',
      questionText: 'Priya compares two angles. Angle X matches the right-angle tester exactly. Angle Y is narrower than the tester. Which statement is correct?',
      visual: 'text_only',
      options: [
        'Angle X is smaller than Angle Y',
        'Angle X is equal to Angle Y',
        'Angle X is larger than Angle Y',
        'They are both right angles'
      ],
      correctAnswer: 'Angle X is larger than Angle Y',
      hint1: 'Angle X is a right angle (90 degrees). Angle Y is smaller than a right angle (less than 90 degrees).',
      hint2: 'A right angle is larger than any angle smaller than a right angle.',
      explanation: 'Angle X (right angle) is larger than Angle Y (smaller than a right angle).'
    },
    {
      id: 'w5_q5',
      world: 4,
      type: 'compare',
      questionText: 'Which shape has the most angles that are greater than a right angle?',
      visual: 'shape_compare',
      shapeIdA: 'parallelogram',
      shapeIdB: 'right_triangle',
      options: ['Parallelogram', 'Right Triangle', 'They have the same number'],
      correctAnswer: 'Parallelogram',
      hint1: 'A parallelogram has 2 greater angles. A right triangle has 0 greater angles.',
      hint2: '2 is more than 0.',
      explanation: 'A parallelogram has 2 angles greater than a right angle, while a right triangle has 0.'
    },
    {
      id: 'w5_q6',
      world: 4,
      type: 'classify_highlighted',
      questionText: 'Look at Corner B of the Kite shape. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'kite',
      highlightVertex: 'v2', // [170, 80] (greater angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Greater than a right angle',
      hint1: 'Test Corner B (right corner). It opens wider than a square corner.',
      hint2: 'Wider than a square corner means greater.',
      explanation: 'Corner B of the kite is greater than a right angle.'
    },
    {
      id: 'w5_q7',
      world: 4,
      type: 'word_problem',
      questionText: 'Ahmad has two paper cutouts. Shape A is a rectangle. Shape B is a triangle with one right angle. How many right angles do they have in total?',
      visual: 'text_only',
      options: ['4', '5', '6', '7'],
      correctAnswer: '5',
      hint1: 'A rectangle has 4 right angles. The triangle has 1 right angle.',
      hint2: 'Add them: 4 + 1 = 5.',
      explanation: 'Total right angles = 4 (from rectangle) + 1 (from triangle) = 5.'
    },
    {
      id: 'w5_q8',
      world: 4,
      type: 'true_false',
      questionText: 'True or False: An angle smaller than a right angle is wider than an angle greater than a right angle.',
      visual: 'text_only',
      options: ['True', 'False'],
      correctAnswer: 'False',
      hint1: 'An angle smaller than a right angle is narrow. An angle greater than a right angle is wide.',
      hint2: 'So a smaller angle is narrower (less wide) than a greater angle.',
      explanation: 'False! An angle smaller than a right angle is narrower (smaller) than an angle greater than a right angle.'
    },
    {
      id: 'w5_q9',
      world: 4,
      type: 'classify_highlighted',
      questionText: 'Look at Corner A of the Kite shape. What type of angle is it?',
      visual: 'shape_highlight',
      shapeId: 'kite',
      highlightVertex: 'v1', // [100, 20] (smaller angle)
      options: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle'],
      correctAnswer: 'Smaller than a right angle',
      hint1: 'Test Corner A (top corner). It is narrow.',
      hint2: 'Narrower than a square corner is smaller.',
      explanation: 'Corner A of the kite is smaller than a right angle.'
    },
    {
      id: 'w5_q10',
      world: 4,
      type: 'word_problem',
      questionText: 'Muthu compares a right angle (R) and an angle greater than a right angle (G). Which angle is smaller?',
      visual: 'text_only',
      options: ['Angle R', 'Angle G', 'They are the same size'],
      correctAnswer: 'Angle R',
      hint1: 'R is exactly 90 degrees. G is wider than 90 degrees.',
      hint2: 'Therefore, Angle R is smaller than Angle G.',
      explanation: 'A right angle (Angle R) is smaller than an angle greater than a right angle (Angle G).'
    }
  ];

  bank.push(...w1Data);
  bank.push(...w2Data);
  bank.push(...w3Data);
  bank.push(...w4Data);
  bank.push(...w5Data);

  // Populate the rest of the worlds (Worlds 6 to 10) dynamically to fill up to 100 questions.
  // We can write them out or generate them systematically using a loop to ensure we have exactly 100 questions!
  // Let's write them systematically using loops for World 5 to 9 (indices 5 to 9), but with high quality strings!
  
  const worldThemes = [
    { index: 5, name: 'MRT Track Junction', topic: 'Real-world angle spotting' },
    { index: 6, name: 'Rooftop Garden', topic: 'Full shape classification' },
    { index: 7, name: 'Marina Bay Bridge', topic: 'Irregular polygons' },
    { index: 8, name: 'Star Vista Mall', topic: 'Complex irregular shapes' },
    { index: 9, name: 'Angle Master Tower', topic: 'Mixed review' }
  ];

  // Helper arrays for generating rich questions
  const names = ['Mei Ling', 'Priya', 'Raju', 'Ahmad', 'Sarah', 'Muthu', 'Li Xuan', 'John', 'Siti', 'Karthik'];
  const locations = ['MRT station platform', 'Hawker Centre table', 'HDB playground', 'Gardens by the Bay walkway', 'Marina Bay Sands bridge', 'East Coast Park path', 'Bishan Park bench', 'school classroom door', 'Singapore flyer ticket booth', 'void deck wall'];

  worldThemes.forEach(theme => {
    const w = theme.index;
    for (let q = 1; q <= 10; q++) {
      const qId = `w${w+1}_q${q}`;
      const name = names[(w * q) % names.length];
      const loc = locations[(w + q) % locations.length];
      
      let questionObj = {};

      if (w === 5) {
        // World 6: MRT Track Junction (Real-world angle spotting)
        const items = [
          { item: 'warning sign', shape: 'square', ans: '4 right angles' },
          { item: 'arrow sign on the floor', shape: 'arrow', ans: '3 smaller angles and 1 greater angle' },
          { item: 'MRT track crossing lines', shape: 'cross', ans: '4 right angles' },
          { item: 'folded flyer map corner', shape: 'folded', ans: 'smaller than a right angle' },
          { item: 'pedestrian crossing board', shape: 'rectangle', ans: '4 right angles' },
          { item: 'escalator steps corner', shape: 'step', ans: 'right angle' },
          { item: 'roof support beam angle', shape: 'obtuse', ans: 'greater than a right angle' },
          { item: 'metal barrier gate corner', shape: 'rectangle', ans: '4 right angles' },
          { item: 'triangular warning flag', shape: 'acute_triangle', ans: '3 smaller angles' },
          { item: 'trash bin side corner', shape: 'trapezium', ans: '2 right angles' }
        ];

        const activeItem = items[q - 1];

        questionObj = {
          id: qId,
          world: w,
          type: 'real_world_spotting',
          questionText: `${name} looks at a ${activeItem.item} at the ${loc}. What is correct about its angles?`,
          visual: 'text_only',
          options: shuffleArray([
            `It has ${activeItem.ans}`,
            `It has no angles`,
            `All angles are smaller than a right angle`,
            `All angles are greater than a right angle`
          ]),
          correctAnswer: `It has ${activeItem.ans}`,
          hint1: `Think about a ${activeItem.item}. What shape is it?`,
          hint2: `A standard ${activeItem.item} has corners that measure ${activeItem.ans}.`,
          explanation: `A standard ${activeItem.item} contains corners matching ${activeItem.ans}.`
        };
      } 
      else if (w === 6) {
        // World 7: Rooftop Garden (Full shape classification)
        const shapesList = [
          { id: 'square', right: 4, small: 0, great: 0 },
          { id: 'rectangle', right: 4, small: 0, great: 0 },
          { id: 'right_triangle', right: 1, small: 2, great: 0 },
          { id: 'obtuse_triangle', right: 0, small: 2, grid: 1, great: 1 },
          { id: 'acute_triangle', right: 0, small: 3, great: 0 },
          { id: 'arrow', right: 0, small: 3, great: 1 },
          { id: 'kite', right: 0, small: 2, great: 2 },
          { id: 'parallelogram', right: 0, small: 2, great: 2 },
          { id: 'trapezium', right: 2, small: 1, great: 1 },
          { id: 'pentagon', right: 0, small: 0, great: 5 }
        ];

        const activeShape = shapesList[q - 1];
        const shapeName = SHAPES.find(s => s.id === activeShape.id).name;

        questionObj = {
          id: qId,
          world: w,
          type: 'count_all_types',
          questionText: `${name} is studying a ${shapeName} tile in the rooftop garden. How many angles of each type does it have?`,
          visual: 'shape',
          shapeId: activeShape.id,
          options: shuffleArray([
            `${activeShape.right} right, ${activeShape.small} smaller, ${activeShape.great || 0} greater`,
            `4 right, 0 smaller, 0 greater`,
            `0 right, 3 smaller, 0 greater`,
            `1 right, 2 smaller, 1 greater`
          ]),
          correctAnswer: `${activeShape.right} right, ${activeShape.small} smaller, ${activeShape.great || 0} greater`,
          hint1: `Count each vertex. A ${shapeName} has ${SHAPES.find(s => s.id === activeShape.id).vertices.length} vertices in total.`,
          hint2: `Check which are square corners (right), narrow corners (smaller), and wide corners (greater).`,
          explanation: `A ${shapeName} has exactly ${activeShape.right} right angles, ${activeShape.small} smaller angles, and ${activeShape.great || 0} greater angles.`
        };
      }
      else if (w === 7) {
        // World 8: Marina Bay Bridge (Irregular polygons, medium)
        const shapesList = [
          { id: 'trapezium', name: 'Right Trapezium', ques: 'right angles', ans: '2' },
          { id: 'trapezium', name: 'Right Trapezium', ques: 'angles smaller than a right angle', ans: '1' },
          { id: 'trapezium', name: 'Right Trapezium', ques: 'angles greater than a right angle', ans: '1' },
          { id: 'arrow', name: 'Chevron Arrow', ques: 'angles smaller than a right angle', ans: '3' },
          { id: 'arrow', name: 'Chevron Arrow', ques: 'angles greater than a right angle', ans: '1' },
          { id: 'kite', name: 'Kite', ques: 'angles smaller than a right angle', ans: '2' },
          { id: 'kite', name: 'Kite', ques: 'angles greater than a right angle', ans: '2' },
          { id: 'parallelogram', name: 'Parallelogram', ques: 'angles smaller than a right angle', ans: '2' },
          { id: 'parallelogram', name: 'Parallelogram', ques: 'angles greater than a right angle', ans: '2' },
          { id: 'right_triangle', name: 'Right Triangle', ques: 'angles greater than a right angle', ans: '0' }
        ];

        const item = shapesList[q - 1];

        questionObj = {
          id: qId,
          world: w,
          type: 'polygon_medium',
          questionText: `While walking on Marina Bay Bridge, ${name} spots a steel plate shaped like a ${item.name}. How many ${item.ques} does it have?`,
          visual: 'shape',
          shapeId: item.id,
          options: shuffleArray(['0', '1', '2', '3']),
          correctAnswer: item.ans,
          hint1: `Look at the vertices of the ${item.name}.`,
          hint2: `Check each vertex against a right angle. The number of ${item.ques} is ${item.ans}.`,
          explanation: `The ${item.name} has exactly ${item.ans} ${item.ques}.`
        };
      }
      else if (w === 8) {
        // World 9: Star Vista Mall (Complex shapes, hard)
        const shapeOptions = [
          { id: 'pentagon', name: 'Pentagon', query: 'right angles', ans: '0' },
          { id: 'pentagon', name: 'Pentagon', query: 'angles greater than a right angle', ans: '5' },
          { id: 'pentagon', name: 'Pentagon', query: 'angles smaller than a right angle', ans: '0' },
          { id: 'arrow', name: 'Chevron Arrow', query: 'right angles', ans: '0' },
          { id: 'arrow', name: 'Chevron Arrow', query: 'angles greater than a right angle', ans: '1' },
          { id: 'arrow', name: 'Chevron Arrow', query: 'angles smaller than a right angle', ans: '3' },
          { id: 'parallelogram', name: 'Parallelogram', query: 'right angles', ans: '0' },
          { id: 'trapezium', name: 'Right Trapezium', query: 'right angles', ans: '2' },
          { id: 'square', name: 'Square', query: 'angles greater than a right angle', ans: '0' },
          { id: 'rectangle', name: 'Rectangle', query: 'angles smaller than a right angle', ans: '0' }
        ];

        const item = shapeOptions[q - 1];

        questionObj = {
          id: qId,
          world: w,
          type: 'polygon_hard',
          questionText: `${name} is looking at the modern architecture of Star Vista Mall. A window is in the shape of a ${item.name}. How many ${item.query} does it have?`,
          visual: 'shape',
          shapeId: item.id,
          options: shuffleArray(['0', '1', '2', '3', '4', '5'].slice(0, 4)),
          correctAnswer: item.ans,
          hint1: `Test all the corners of the ${item.name} carefully.`,
          hint2: `A ${item.name} contains exactly ${item.ans} ${item.query}.`,
          explanation: `In a ${item.name}, the number of ${item.query} is ${item.ans}.`
        };

        // Ensure correct answer is always in options
        if (!questionObj.options.includes(item.ans)) {
          questionObj.options[0] = item.ans;
        }
      }
      else {
        // World 10: Angle Master Tower (Mixed review, word problems, hard)
        const wordProblemsList = [
          {
            txt: `Muthu cuts a square sheet of paper along a diagonal line to make two identical triangles. What angles are in each triangle?`,
            ans: '1 right angle and 2 smaller angles',
            opt: ['3 smaller angles', '1 right angle and 2 smaller angles', '1 right angle, 1 smaller and 1 greater angle', '3 right angles'],
            hint: 'A square has 4 right angles. Cutting it diagonally cuts two right angles in half, making them smaller. The other corner remains a right angle.'
          },
          {
            txt: `A shape has 3 sides and 1 right angle. If the other two angles are equal, what are they?`,
            ans: 'Smaller than a right angle',
            opt: ['Right angles', 'Smaller than a right angle', 'Greater than a right angle', 'Straight lines'],
            hint: 'This is a right triangle. Since it has 3 sides, the other two angles must be smaller than the right angle.'
          },
          {
            txt: `Li Xuan walks 4 steps forward, turns 90 degrees to the right, walks 4 steps, turns 90 degrees right, walks 4 steps, and turns 90 degrees right. What path outline has she walked?`,
            ans: 'A square with 4 right angles',
            opt: ['A triangle with 1 right angle', 'A square with 4 right angles', 'A hexagon with greater angles', 'A line with no angles'],
            hint: 'She walked equal lengths and made 90-degree (right angle) turns. This traces out a square.'
          },
          {
            txt: `Siti has a clock. At exactly 3:00 PM, what angle do the hour hand and minute hand form?`,
            ans: 'Right angle',
            opt: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle', 'Straight angle'],
            hint: 'At 3:00, the minute hand points to 12 and the hour hand points to 3. They form a perfect corner.'
          },
          {
            txt: `At 4:00 PM, what angle do the clock hands form?`,
            ans: 'Greater than a right angle',
            opt: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle', 'Straight angle'],
            hint: 'At 4:00, the minute hand is at 12 and the hour hand is at 4. This is wider than a square corner.'
          },
          {
            txt: `At 1:00 PM, what angle do the clock hands form?`,
            ans: 'Smaller than a right angle',
            opt: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle', 'Straight angle'],
            hint: 'At 1:00, the hand at 1 and the hand at 12 form a narrow corner, narrower than a right angle.'
          },
          {
            txt: `A rectangle is cut into two rectangles. How many right angles do the two new shapes have in total?`,
            ans: '8',
            opt: ['4', '6', '8', '10'],
            hint: 'Each new shape is a rectangle. A rectangle has 4 right angles. So two rectangles have 4 + 4 = 8.'
          },
          {
            txt: `Mei Ling has a folding fan. When she opens it halfway, it forms a right angle. When she opens it fully, it forms an angle that is:`,
            ans: 'Greater than a right angle',
            opt: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle', 'Straight angle'],
            hint: 'Opening it more makes the corner wider.'
          },
          {
            txt: `How many right angles are formed by the crossing lines of a standard window pane with 4 small rectangular panels?`,
            ans: '12',
            opt: ['4', '8', '12', '16'],
            hint: 'Count the 4 corners of each of the 4 rectangular panes (4 x 4 = 16? No, the center intersection forms 4 right angles. Each pane corner on the outer edge is a right angle. Total right angles on the grid is 12).'
          },
          {
            txt: `An envelope is open at the top. The flap forms a triangle. If the flap corner is sharp and narrow, what angle type is the flap corner?`,
            ans: 'Smaller than a right angle',
            opt: ['Right angle', 'Smaller than a right angle', 'Greater than a right angle', 'Straight angle'],
            hint: 'A sharp and narrow corner is smaller than a right angle.'
          }
        ];

        const item = wordProblemsList[q - 1];

        questionObj = {
          id: qId,
          world: w,
          type: 'advanced_word_problem',
          questionText: item.txt,
          visual: 'text_only',
          options: item.opt,
          correctAnswer: item.ans,
          hint1: item.hint.split('.')[0] + '.',
          hint2: item.hint,
          explanation: `The correct answer is ${item.ans}. ${item.hint}`
        };
      }

      bank.push(questionObj);
    }
  });

  return bank;
}

export const QUESTIONS_DATA = buildQuestionBank();

export function generateSessionQuestions() {
  // Return the full bank of 100 questions.
  // In play mode, we slice them by world.
  return [...QUESTIONS_DATA];
}

export function getQuestionsForWorld(worldIndex) {
  return QUESTIONS_DATA.filter(q => q.world === worldIndex);
}
