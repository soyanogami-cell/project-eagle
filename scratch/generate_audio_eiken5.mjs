import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { execFileSync } from 'child_process';
import ffmpegPath from 'ffmpeg-static';

// Load .env
dotenv.config();

const GOOGLE_API_KEY = process.env.GOOGLE_CLOUD_TTS_API_KEY || process.env.GOOGLE_API_KEY;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MOCK_DATA_PATH = path.resolve(__dirname, '../frontend/src/data/courses/eiken_5/mock1_listening.js');
const OUTPUT_DIR = path.resolve(__dirname, '../frontend/public/assets/audio/eiken5_mock1');

async function ensureDirectoryExists(dir) {
  try {
    await fs.access(dir);
  } catch (e) {
    await fs.mkdir(dir, { recursive: true });
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log('🚀 [Project Eagle] Starting Google Cloud TTS Audio Generation Pipeline for Eiken 5...');
  
  if (!GOOGLE_API_KEY) {
    console.error('❌ GOOGLE_API_KEY is missing from .env!');
    process.exit(1);
  }

  await ensureDirectoryExists(OUTPUT_DIR);

  // Dynamic import of the mock test JS file via temp file strategy
  const tempPath = path.resolve(__dirname, 'temp_eiken5_listening.mjs');
  let mockData;
  try {
    let fileContent = await fs.readFile(MOCK_DATA_PATH, 'utf8');
    fileContent = fileContent.replace('export const eiken5_mock1_listening =', 'const pool =');
    await fs.writeFile(tempPath, fileContent + '\nexport { pool };', 'utf8');
    const mod = await import(`file://${tempPath}`);
    mockData = mod.pool;
  } catch (e) {
    console.error('❌ Failed to load Eiken 5 listening data file:', e);
    process.exit(1);
  } finally {
    try { await fs.unlink(tempPath); } catch (e) {}
  }

  console.log(`📋 Found ${mockData.length} total listening questions.`);

  // Create absolute path to temporary workspace directory for audio processing
  const tempWorkDir = path.resolve(__dirname, 'temp_audio_work_eiken5');
  await ensureDirectoryExists(tempWorkDir);

  // Create silence files
  const shortSilence = path.join(tempWorkDir, 'silence_short.mp3'); // 0.6 seconds
  const longSilence = path.join(tempWorkDir, 'silence_long.mp3');   // 1.5 seconds
  
  try {
    execFileSync(ffmpegPath, [
      '-y',
      '-f', 'lavfi',
      '-i', 'anullsrc=r=24000:cl=mono',
      '-t', '0.6',
      '-c:a', 'libmp3lame',
      '-b:a', '48k',
      shortSilence
    ], { stdio: 'ignore' });

    execFileSync(ffmpegPath, [
      '-y',
      '-f', 'lavfi',
      '-i', 'anullsrc=r=24000:cl=mono',
      '-t', '1.5',
      '-c:a', 'libmp3lame',
      '-b:a', '48k',
      longSilence
    ], { stdio: 'ignore' });
  } catch (e) {
    console.error('❌ Failed to create silence files using FFmpeg:', e.message);
    process.exit(1);
  }

  for (let qIdx = 0; qIdx < mockData.length; qIdx++) {
    const q = mockData[qIdx];
    const outputFilename = path.basename(q.audioFile || `${q.id}.mp3`);
    const finalOutputPath = path.join(OUTPUT_DIR, outputFilename);

    console.log(`\n--------------------------------------------------`);
    console.log(`🎵 [${qIdx + 1}/${mockData.length}] Processing Question ID: ${q.id}`);
    console.log(`📁 Target Output: ${finalOutputPath}`);

    // Skip generation if final merged audio already exists
    try {
      await fs.access(finalOutputPath);
      console.log(`  ⏭️ File already exists. Skipping audio generation for this question.`);
      continue;
    } catch (e) {
      // File does not exist, continue to generate
    }

    if (!q.script || q.script.length === 0) {
      console.warn(`⚠️ Warning: Question ${q.id} has no script. Skipping audio generation.`);
      continue;
    }

    const tempFileList = [];
    
    // Generate voice for each speech line in the script
    for (let sIdx = 0; sIdx < q.script.length; sIdx++) {
      const line = q.script[sIdx];
      const speaker = line.speaker; // 'N', 'F', 'M'
      const text = line.text;
      const tempSpeechFile = path.join(tempWorkDir, `temp_q${qIdx}_s${sIdx}.mp3`);

      console.log(`  🗣️ Line ${sIdx + 1}/${q.script.length} | Speaker: ${speaker} | Text: "${text.substring(0, 30)}..."`);

      let apiSuccess = false;
      let retryCount = 0;
      const maxRetries = 5;

      // Select voice actor and speaking rate (0.85x for clear, slightly slower Eiken 5 pacing)
      let voiceName = 'en-US-Neural2-H'; // Narrator (default)
      let speakingRate = 0.85;
      
      if (speaker === 'F') {
        voiceName = 'en-US-Neural2-F'; // Female dialogue
      } else if (speaker === 'M') {
        voiceName = 'en-US-Neural2-D'; // Male dialogue
      }

      while (!apiSuccess && retryCount < maxRetries) {
        try {
          const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${GOOGLE_API_KEY}`;
          const isSsml = text.includes('<speak>');
          const payload = {
            input: isSsml ? { ssml: text } : { text: text },
            voice: { languageCode: 'en-US', name: voiceName },
            audioConfig: { audioEncoding: 'MP3', speakingRate: speakingRate }
          };

          const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            const errBody = await response.text();
            throw new Error(`Google Cloud TTS Error: ${response.status} - ${errBody}`);
          }

          const data = await response.json();
          if (!data.audioContent) {
            throw new Error(`No audio data found in Google Cloud TTS response`);
          }
          const audioBuffer = Buffer.from(data.audioContent, 'base64');
          await fs.writeFile(tempSpeechFile, audioBuffer);
          apiSuccess = true;
        } catch (err) {
          retryCount++;
          console.error(`    ❌ Attempt ${retryCount} failed:`, err.message);
          if (retryCount < maxRetries) {
            console.log(`    ⏳ Retrying Cloud TTS in 3 seconds...`);
            await sleep(3000);
          } else {
            console.error(`    🔥 Fatal error: All attempts to generate speech failed for line: "${text}"`);
            process.exit(1);
          }
        }
      }

      // Add generated speech to merge queue
      tempFileList.push(tempSpeechFile);

      // Add a silence pause after each speech line for natural pacing
      if (sIdx < q.script.length - 1) {
        // If the current line is narrator introducing dialogue, give a longer pause, else standard short pause
        const nextLine = q.script[sIdx + 1];
        if (speaker === 'N' && nextLine.speaker !== 'N') {
          tempFileList.push(longSilence);
        } else {
          tempFileList.push(shortSilence);
        }
      }

      // Gentle rate-limit pacing delay to minimize hitting rate limits
      await sleep(1500);
    }

    // Merge all temporary audio segments
    const fileListPath = path.join(tempWorkDir, `filelist_q${qIdx}.txt`);
    let fileListContent = '';
    for (const fPath of tempFileList) {
      const escapedPath = fPath.replace(/\\/g, '/').replace(/'/g, "'\\''");
      fileListContent += `file '${escapedPath}'\n`;
    }
    await fs.writeFile(fileListPath, fileListContent, 'utf8');

    console.log(`  🔗 Merging ${tempFileList.length} audio chunks into final file...`);
    try {
      execFileSync(ffmpegPath, [
        '-y',
        '-f', 'concat',
        '-safe', '0',
        '-i', fileListPath,
        '-c', 'copy',
        finalOutputPath
      ], { stdio: 'ignore' });
      console.log(`  ✅ [SUCCESS] Created merged file: ${outputFilename}`);
    } catch (e) {
      console.error(`  ❌ FFmpeg merge failed:`, e.message);
      process.exit(1);
    }

    // Cleanup temporary speech chunks and file list for this question
    for (const fPath of tempFileList) {
      if (fPath !== shortSilence && fPath !== longSilence) {
        try { await fs.unlink(fPath); } catch (e) {}
      }
    }
    try { await fs.unlink(fileListPath); } catch (e) {}
  }

  // Final cleanup of silence files and temp directory
  try {
    await fs.unlink(shortSilence);
    await fs.unlink(longSilence);
    await fs.rmdir(tempWorkDir);
  } catch (e) {}

  console.log('\n🎉 [Project Eagle] Google Cloud TTS Audio Pipeline completed successfully!');
}

run();
