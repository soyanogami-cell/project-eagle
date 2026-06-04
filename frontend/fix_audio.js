const fs = require('fs');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
ffmpeg.setFfmpegPath(ffmpegPath);

const dir = './public/assets/audio/n3_custom/';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.mp3'));

async function processFile(file) {
    const rawPath = dir + file;
    const finalPath = dir + file.replace('.mp3', '_fixed.mp3');
    const pcmPath = dir + file.replace('.mp3', '.pcm');
    
    // 現在の .mp3 は実は拡張子だけmp3で中身はRAW PCMのため、.pcm に変更
    fs.renameSync(rawPath, pcmPath);

    return new Promise((resolve, reject) => {
        ffmpeg()
            .input(pcmPath)
            .inputFormat('s16le') // Gemini出力: 16-bit little endian
            .inputOptions('-ar', '24000', '-ac', '1') // 24kHz Mono
            .audioCodec('libmp3lame')
            .save(finalPath)
            .on('end', () => {
                // 正式なmp3として上書き（元のファイル名に戻す）
                fs.renameSync(finalPath, rawPath); 
                fs.unlinkSync(pcmPath); // rawファイルを削除
                resolve();
            })
            .on('error', err => reject(err));
    });
}

(async () => {
    console.log(`[Start] Conversion of ${files.length} RAW audio files to True MP3...`);
    for (const f of files) {
        console.log(`Converting ${f} ...`);
        await processFile(f);
    }
    console.log("[Completed] All files have been properly encoded to MP3!");
})();
