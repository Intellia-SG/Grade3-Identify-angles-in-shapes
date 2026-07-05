import fs from 'fs';
import path from 'path';

const mapPath = path.resolve('src/utils/audioMap.js');
const audioDir = path.resolve('public/assets/audio');

if (!fs.existsSync(mapPath)) {
  console.error("Error: src/utils/audioMap.js does not exist.");
  process.exit(1);
}

if (!fs.existsSync(audioDir)) {
  console.log("Audio directory does not exist. Nothing to clean.");
  process.exit(0);
}

// Read the audio map values
let referencedFiles = new Set();
try {
  const fileContent = fs.readFileSync(mapPath, 'utf8');
  const regex = /["'](.*?)["']:\s*["'](.*?)["']/g;
  let match;
  while ((match = regex.exec(fileContent)) !== null) {
    // Value is like '/assets/audio/filename.mp3'
    // Extract the filename portion
    const fileName = path.basename(match[2]);
    referencedFiles.add(fileName);
  }
} catch (err) {
  console.error("Error reading audioMap.js:", err.message);
  process.exit(1);
}

console.log(`Loaded ${referencedFiles.size} referenced audio files from audioMap.js`);

// Read directory files
let deletedCount = 0;
try {
  const files = fs.readdirSync(audioDir);
  for (const file of files) {
    if (file.endsWith('.mp3') && !referencedFiles.has(file)) {
      const fullPath = path.join(audioDir, file);
      fs.unlinkSync(fullPath);
      console.log(`Deleted orphaned audio file: ${file}`);
      deletedCount++;
    }
  }
} catch (err) {
  console.error("Error scanning/cleaning audio directory:", err.message);
  process.exit(1);
}

console.log(`Clean complete. Deleted ${deletedCount} orphaned files.`);
