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
// Patch native URL rather than overwriting it
if (globalThis.URL) {
  globalThis.URL.createObjectURL = () => '';
} else {
  globalThis.URL = class {
    static createObjectURL() { return ''; }
  };
}

import fs from 'fs';
import path from 'path';

// Load environment variables from .env.local manually
let API_KEY = '';
const envPath = path.resolve('.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split(/\r?\n/);
  for (const line of lines) {
    if (line.trim().startsWith('VITE_ELEVENLABS_API_KEY=')) {
      API_KEY = line.split('=')[1].trim();
      // Remove surrounding quotes if any
      if ((API_KEY.startsWith('"') && API_KEY.endsWith('"')) || (API_KEY.startsWith("'") && API_KEY.endsWith("'"))) {
        API_KEY = API_KEY.slice(1, -1);
      }
    }
  }
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

if (!API_KEY) {
  console.error("Error: VITE_ELEVENLABS_API_KEY is not defined in .env.local");
  process.exit(1);
}

// Import narration scripts
import * as narration from '../src/utils/narration.js';

// Voice settings per style
const VOICE_SETTINGS = {
  celebration:  { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement:{ stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:     { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:     { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:     { stability: 0.28, similarity_boost: 0.60, style: 0.30, use_speaker_boost: true },
  instruction:  { stability: 0.22, similarity_boost: 0.58, style: 0.45, use_speaker_boost: true },
  statement:    { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

// 1. Gather all narration phrases
const phrases = [];

function addPhrases(segments) {
  if (!segments) return;
  const list = Array.isArray(segments) ? segments : [segments];
  for (const seg of list) {
    if (seg && seg.text) {
      phrases.push({ text: seg.text, style: seg.style || 'statement' });
    }
  }
}

// Intro
addPhrases(narration.introNarration());
// Wonder
addPhrases(narration.wonderNarration());
// Story (Slides 0 to 7)
for (let i = 0; i <= 7; i++) {
  addPhrases(narration.getStoryNarration(i));
}
// Simulate Intros & Completion
addPhrases(narration.simulateStationAIntro());
addPhrases(narration.simulateStationBIntro());
addPhrases(narration.simulateStationCIntro());
addPhrases(narration.simulateCompleteNarration());
// Play Wrong
addPhrases(narration.playWrongNarration());
// World Intros (0 to 9)
for (let i = 0; i <= 9; i++) {
  addPhrases(narration.worldIntros[i]);
}
// World Completes (0 to 9)
for (let i = 0; i <= 9; i++) {
  addPhrases(narration.worldCompletes[i]);
}
// Streaks
for (const key of [3, 6, 9, 12]) {
  addPhrases(narration.streakNarrations[key]);
}
// Reflection
addPhrases(narration.reflectIntroNarration());
addPhrases(narration.reflectCongratsNarration());
addPhrases(narration.reflectConfidenceNarration());
addPhrases(narration.reflectCertNarration());

// Additional common speak strings from components
const ADDITIONAL_STRINGS = [
  { text: 'Narrow corner — smaller than a right angle!', style: 'statement' },
  { text: 'Wide corner — greater than a right angle!', style: 'statement' },
  { text: 'You selected Corner A. Is it right, smaller, or greater than a right angle?', style: 'statement' },
  { text: 'You selected Corner B. Is it right, smaller, or greater than a right angle?', style: 'statement' },
  { text: 'You selected Corner C. Is it right, smaller, or greater than a right angle?', style: 'statement' },
  { text: 'You selected Corner D. Is it right, smaller, or greater than a right angle?', style: 'statement' },
  { text: "That's not quite right. Look at the corner opening. Is it a square corner, narrower, or wider?", style: 'statement' },
  { text: 'Aligning with vertex A. Classify this angle!', style: 'statement' },
  { text: 'Aligning with vertex B. Classify this angle!', style: 'statement' },
  { text: 'Aligning with vertex C. Classify this angle!', style: 'statement' },
  { text: 'Aligning with vertex D. Classify this angle!', style: 'statement' },
  { text: 'Look closely! Does the angle open wider, narrower, or match the paper corner?', style: 'statement' },
  { text: 'You selected Square. Which bin does it belong to?', style: 'statement' },
  { text: 'You selected Rectangle. Which bin does it belong to?', style: 'statement' },
  { text: 'You selected Right Triangle. Which bin does it belong to?', style: 'statement' },
  { text: 'You selected Acute Triangle. Which bin does it belong to?', style: 'statement' },
  { text: 'You selected Obtuse Triangle. Which bin does it belong to?', style: 'statement' },
  { text: 'You selected Parallelogram. Which bin does it belong to?', style: 'statement' },
  { text: 'Check the corners again! Does it have right angles, smaller angles, or both?', style: 'statement' },
  { text: 'Please write a bit more about what you learned. Try at least a few words!', style: 'statement' },
  { text: "Level failed. Let's return to the map and try again!", style: 'statement' }
];

for (const p of ADDITIONAL_STRINGS) {
  phrases.push(p);
}

// 2. Deduplicate phrases by text (keeping style)
const uniquePhrasesMap = new Map();
for (const p of phrases) {
  const normalizedText = p.text.trim();
  if (!uniquePhrasesMap.has(normalizedText)) {
    uniquePhrasesMap.set(normalizedText, p.style);
  }
}

const uniquePhrases = Array.from(uniquePhrasesMap.entries()).map(([text, style]) => ({ text, style }));
console.log(`Gathered ${phrases.length} total phrases. Unique phrases to check: ${uniquePhrases.length}`);

// 3. Helper to slugify filenames
function getSlug(text, style) {
  let slug = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 45);
  
  let hash = 0;
  const str = text + style;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  const hashStr = Math.abs(hash).toString(36);
  return `${slug}_${hashStr}`;
}

const AUDIO_DIR = path.resolve('public/assets/audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

// Load existing audioMap.js content dynamically or parse it
let audioMap = {};
const mapPath = path.resolve('src/utils/audioMap.js');
if (fs.existsSync(mapPath)) {
  try {
    const fileContent = fs.readFileSync(mapPath, 'utf8');
    // Simple regex parsing of key-value pairs to avoid import/eval issues if file is modified
    const regex = /["'](.*?)["']:\s*["'](.*?)["']/g;
    let match;
    while ((match = regex.exec(fileContent)) !== null) {
      audioMap[match[1]] = match[2];
    }
    console.log(`Loaded ${Object.keys(audioMap).length} existing entries from audioMap.js`);
  } catch (err) {
    console.warn("Could not read/parse existing audioMap.js, starting fresh:", err.message);
  }
}

// Function to write/save audioMap.js file
function writeAudioMap() {
  const header = `// ─── Auto-generated by scripts/generate_audio.js ───────────────────────────\n// Maps narration text → local /assets/audio/*.mp3 path for fully offline playback.\n\nexport const audioMap = {\n`;
  const footer = `};\n`;
  
  let body = '';
  // Sort keys alphabetically for neatness
  const sortedKeys = Object.keys(audioMap).sort();
  for (const key of sortedKeys) {
    // Escape single quotes in key/value
    const escKey = key.replace(/'/g, "\\'");
    const escVal = audioMap[key].replace(/'/g, "\\'");
    body += `  '${escKey}': '${escVal}',\n`;
  }
  
  fs.writeFileSync(mapPath, header + body + footer, 'utf8');
}

// 4. API Request loop
let successCount = 0;
let skippedCount = 0;
let errorCount = 0;

for (let i = 0; i < uniquePhrases.length; i++) {
  const { text, style } = uniquePhrases[i];
  
  // Check if we already have this in our map
  if (audioMap[text]) {
    const filePath = path.join('public', audioMap[text]);
    if (fs.existsSync(path.resolve(filePath))) {
      skippedCount++;
      continue;
    }
  }

  const slug = getSlug(text, style);
  const fileName = `${slug}.mp3`;
  const relativePath = `/assets/audio/${fileName}`;
  const absolutePath = path.join(AUDIO_DIR, fileName);

  console.log(`[${i + 1}/${uniquePhrases.length}] Generating: "${text.slice(0, 30)}..." [Style: ${style}]`);

  try {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'xi-api-key': API_KEY,
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Status ${res.status}: ${errText}`);
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(absolutePath, buffer);

    // Save to map and write map file immediately to preserve progress
    audioMap[text] = relativePath;
    writeAudioMap();
    successCount++;

    // Small delay between requests to not hit rate limits or overload the API
    await new Promise(r => setTimeout(r, 400));
  } catch (err) {
    console.error(`Failed to generate audio for "${text.slice(0, 30)}...":`, err.message);
    errorCount++;
    // If it's a quota error, we might want to stop early
    if (err.message.includes('quota') || err.message.includes('401') || err.message.includes('429')) {
      console.error("Critical error encountered. Stopping generation loop.");
      break;
    }
  }
}

console.log("\n========================================");
console.log(`Generation run complete.`);
console.log(`- Success: ${successCount}`);
console.log(`- Skipped: ${skippedCount}`);
console.log(`- Errors:  ${errorCount}`);
console.log(`Total active registry entries: ${Object.keys(audioMap).length}`);
console.log("========================================\n");
