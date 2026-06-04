import wave
import struct
import math
import subprocess
import os

def generate_tone(filename, freq_start, freq_end, duration, waveform='square', volume=0.3):
    sample_rate = 44100
    num_samples = int(sample_rate * duration)
    
    wav_filename = filename.replace('.mp3', '.wav')
    with wave.open(wav_filename, 'w') as wav_file:
        wav_file.setnchannels(1) # mono
        wav_file.setsampwidth(2) # 16-bit
        wav_file.setframerate(sample_rate)
        
        for i in range(num_samples):
            t = float(i) / sample_rate
            # Linear frequency sweep
            current_freq = freq_start + (freq_end - freq_start) * (t / duration)
            
            # Phase accumulation (approximation for simple sweep)
            # True phase is integral of freq, so phase = 2 * pi * (freq_start * t + (freq_end - freq_start) * t^2 / (2 * duration))
            phase = 2 * math.pi * (freq_start * t + (freq_end - freq_start) * t**2 / (2 * duration))
            
            if waveform == 'square':
                sample = 1.0 if math.sin(phase) > 0 else -1.0
            elif waveform == 'triangle':
                sample = 2.0 * abs(2.0 * (phase / (2 * math.pi) - math.floor(phase / (2 * math.pi) + 0.5))) - 1.0
            else:
                sample = math.sin(phase)
                
            # Envelope (quick fade out to avoid clicks)
            env = 1.0
            if t > duration - 0.05:
                env = (duration - t) / 0.05
            if t < 0.01:
                env = t / 0.01
                
            # 16-bit quantization
            value = int(sample * volume * env * 32767.0)
            data = struct.pack('<h', value)
            wav_file.writeframesraw(data)
            
    # Convert to MP3
    ffmpeg_cmd = [
        "./frontend/node_modules/ffmpeg-static/ffmpeg", "-y",
        "-i", wav_filename,
        "-codec:a", "libmp3lame", "-b:a", "128k",
        filename
    ]
    subprocess.run(ffmpeg_cmd, capture_output=True)
    os.remove(wav_filename)
    print(f"✅ Created 16-bit Retro Voice: {filename}")

# Happy: Ascending pitch (like a cute jump)
generate_tone("./frontend/public/assets/audio/meow_happy.mp3", 600, 1200, 0.3, 'square', 0.15)

# Sad: Descending pitch
generate_tone("./frontend/public/assets/audio/meow_sad.mp3", 800, 300, 0.5, 'square', 0.15)

# Purr: Fast alternating low pitch (tremolo effect, we simulate it with a short repeating wave)
# Actually, let's just make the purr a short low tone
generate_tone("./frontend/public/assets/audio/neko_purr.mp3", 300, 300, 0.1, 'triangle', 0.2)
