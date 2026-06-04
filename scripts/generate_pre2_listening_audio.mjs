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

const MOCK_DATA_PATH = path.resolve(__dirname, '../data/eiken_pre2_listening_questions_generated.json');
const OUTPUT_DIR = path.resolve(__dirname, '../frontend/public/assets/audio/eiken_pre2_listening');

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
  console.log('🚀 [Project Eagle] Starting Google Cloud TTS Audio Generation Pipeline for Eiken Pre-2...');
  
  if (!GOOGLE_API_KEY) {
    console.error('❌ GOOGLE_API_KEY is missing from .env!');
    process.exit(1);
  }

  await ensureDirectoryExists(OUTPUT_DIR);

  // Load the generated questions JSON
  let mockData;
  try {
    const rawData = await fs.readFile(MOCK_DATA_PATH, 'utf8');
    mockData = JSON.parse(rawData);
  } catch (e) {
    console.error('❌ Failed to load generated Eiken Pre-2 listening questions JSON:', e.message);
    process.exit(1);
  }

  console.log(`📋 Loaded ${mockData.length} total listening questions.`);

  // Create temporary workspace directory for audio processing
  const tempWorkDir = path.resolve(__dirname, 'temp_audio_work_pre2');
  await ensureDirectoryExists(tempWorkDir);

  // Create silence files (0.8s and 1.6s for Eiken Pre-2 pacing)
  const shortSilence = path.join(tempWorkDir, 'silence_short.mp3'); 
  const longSilence = path.join(tempWorkDir, 'silence_long.mp3');   
  
  try {
    execFileSync(ffmpegPath, [
      '-y',
      '-f', 'lavfi',
      '-i', 'anullsrc=r=24000:cl=mono',
      '-t', '0.8',
      '-c:a', 'libmp3lame',
      '-b:a', '48k',
      shortSilence
    ], { stdio: 'ignore' });

    execFileSync(ffmpegPath, [
      '-y',
      '-f', 'lavfi',
      '-i', 'anullsrc=r=24000:cl=mono',
      '-t', '1.6',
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
    const outputFilename = path.basename(q.audioFile || `pre2_listening_q_${q.id.split('_').pop()}.mp3`);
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

      console.log(`  🗣️ Line ${sIdx + 1}/${q.script.length} | Speaker: ${speaker} | Text: "${text.substring(0, 40)}..."`);

      let apiSuccess = false;
      let retryCount = 0;
      const maxRetries = 5;

      // Select voice actor and speaking rate (0.92x for clear, standard Pre-2 pacing)
      let voiceName = 'en-US-Neural2-H'; // Narrator (default)
      let speakingRate = 0.92;
      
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
        const nextLine = q.script[sIdx + 1];
        if (speaker === 'N' && nextLine.speaker !== 'N') {
          tempFileList.push(longSilence);
        } else {
          tempFileList.push(shortSilence);
        }
      }

      // Gentle rate-limit pacing delay to minimize hitting API rate limits
      await sleep(1000);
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
