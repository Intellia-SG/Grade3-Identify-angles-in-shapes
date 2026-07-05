// ──────────────────────────────────────────────────
// Narration Scripts — Identifying Angles in Shapes
// ──────────────────────────────────────────────────

import { say, ask, cheer, emphasize, instruct, celebrate } from './audio.js';

export const introNarration = () => [
  cheer("Welcome to Identifying Angles in Shapes!"),
  say("Let's join Mei Ling and explore how lines meet at a point to make corners and angles."),
  ask("Are you ready to find right angles, smaller angles, and greater angles?"),
  cheer("Let's get started on our learning journey!")
];

export const wonderNarration = () => [
  ask("Look at this kite – some corners feel wide, some feel narrow. Which corners are perfect squares?"),
  say("Let's explore the angles of the kite together!")
];

export const getStoryNarration = (slideIndex) => {
  const scripts = [
    // Slide 0
    [
      say("Mei Ling is building a kite from paper shapes with her grandfather at the void deck.")
    ],
    // Slide 1
    [
      say("Her grandfather shows her a right-angle tester."),
      emphasize("We can use this corner of paper to check if any angle is a right angle!")
    ],
    // Slide 2
    [
      say("They test the square paper. All four corners match the right-angle tester exactly."),
      emphasize("A square has four right angles!")
    ],
    // Slide 3
    [
      say("Next, they look at a rectangle. Its corners also match the right-angle tester."),
      emphasize("A rectangle has four right angles too!")
    ],
    // Slide 4
    [
      say("Then, Mei Ling tests a right triangle. One corner matches the tester exactly."),
      say("But the other two corners are narrower, and fit inside the tester! These are smaller than a right angle.")
    ],
    // Slide 5
    [
      say("Some shapes have corners that are wider. Mei Ling finds that the side corners of a kite are wider than the tester."),
      say("Since they open wider, they are greater than a right angle!")
    ],
    // Slide 6
    [
      say("By using the tester, they can classify any corner as a right angle, an angle smaller than a right angle, or an angle greater than a right angle!")
    ],
    // Slide 7
    [
      say("Now their kite is ready to fly high in the sky! Mei Ling is excited to spot more angles in shapes all around her!"),
      celebrate("With their kite soaring, they celebrate a wonderful day of math and fun!")
    ]
  ];
  return scripts[slideIndex] || [];
};

export const simulateStationAIntro = () => [
  instruct("Welcome to the Angle Tester Station! Drag the tester onto the shape's vertices to align and check their classifications.")
];

export const simulateStationBIntro = () => [
  instruct("Welcome to the Shape Explorer Station! Tap each vertex of the active shape to identify and classify its angle type.")
];

export const simulateStationCIntro = () => [
  instruct("Welcome to the Angle Sorting Station! Drag each shape card into the correct bin based on its angles.")
];

export const simulateCompleteNarration = () => [
  celebrate("Fantastic job! You've successfully finished all three stations! Now you are ready to play!")
];

export const playWrongNarration = () => [
  say("That's okay! Take a close look and try again. You can do it!")
];

export const worldIntros = {
  0: [celebrate("Welcome to Kite Corner! Let's spot some right angles.")],
  1: [celebrate("Welcome to Playground Path! Let's practice right angles on medium shapes.")],
  2: [celebrate("Welcome to Void Deck Windows! Let's explore mixed angle types on easy shapes.")],
  3: [celebrate("Welcome to Hawker Centre Tables! Let's practice mixed angle types on medium shapes.")],
  4: [celebrate("Welcome to Garden City Park! Let's compare angles.")],
  5: [celebrate("Welcome to MRT Track Junction! Let's spot angles in real-world objects.")],
  6: [celebrate("Welcome to Rooftop Garden! Let's classify all the angles of a shape.")],
  7: [celebrate("Welcome to Marina Bay Bridge! Let's examine angles on medium irregular polygons.")],
  8: [celebrate("Welcome to Star Vista Mall! Let's tackle angles on hard irregular shapes.")],
  9: [celebrate("Welcome to Angle Master Tower! Let's complete the final mixed review!")],
};

export const worldCompletes = {
  0: [cheer("Great job! You completed Kite Corner!")],
  1: [cheer("Great job! You completed Playground Path!")],
  2: [cheer("Great job! You completed Void Deck Windows!")],
  3: [cheer("Great job! You completed Hawker Centre Tables!")],
  4: [cheer("Great job! You completed Garden City Park!")],
  5: [cheer("Great job! You completed MRT Track Junction!")],
  6: [cheer("Great job! You completed Rooftop Garden!")],
  7: [cheer("Great job! You completed Marina Bay Bridge!")],
  8: [cheer("Great job! You completed Star Vista Mall!")],
  9: [celebrate("Great job! You completed Angle Master Tower!")],
};

export const streakNarrations = {
  3: [cheer("3 in a row! You are on fire!")],
  6: [cheer("6 in a row! You are doing awesome!")],
  9: [cheer("9 in a row! Unbelievable streak!")],
  12: [celebrate("12 in a row! You are an angle master!")],
};

export const reflectIntroNarration = () => [
  ask("You have completed your journey! What is the most interesting thing you learned about angles in shapes today?")
];

export const reflectCongratsNarration = () => [
  cheer("Wonderful reflection! Recognizing angles helps us understand the shapes of everything around us.")
];

export const reflectConfidenceNarration = () => [
  ask("How confident do you feel now about identifying and classifying angles in shapes?")
];

export const reflectCertNarration = () => [
  celebrate("Congratulations! You are officially a Shape Angle Master!")
];
