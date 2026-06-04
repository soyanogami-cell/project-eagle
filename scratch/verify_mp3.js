const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const ffprobePath = require('ffprobe-static').path;

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath);

const targetFile = 'frontend/public/assets/audio/n2_mock3/n2_m3_listening_task_0_1.mp3';

ffmpeg.ffprobe(targetFile, (err, metadata) => {
  if (err) {
    console.error("❌ FFprobe Error:", err.message);
  } else {
    console.log("✅ FFprobe Success!");
    console.log("Format:", metadata.format.format_name);
    console.log("Duration:", metadata.format.duration, "seconds");
    console.log("Bitrate:", metadata.format.bit_rate, "bps");
  }
});
