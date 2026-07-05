// Mock browser globals before imports
globalThis.window = {
  speechSynthesis: {
    cancel() {},
    getVoices() { return []; },
    speak() {}
  },
  AudioContext: class {},
  webkitAudioContext: class {}
};
globalThis.Audio = class {
  play() {}
  pause() {}
};
globalThis.URL = {
  createObjectURL() { return ''; }
};

import { introNarration } from '../src/utils/narration.js';
import { QUESTIONS_DATA } from '../src/data/questionBank.js';

console.log("Narration import success, sample:", introNarration());
console.log("Question Bank import success, total questions:", QUESTIONS_DATA.length);
