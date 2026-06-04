import wave
import struct
import math
import subprocess
import os

sample_rate = 44100

def make_chord_arpeggio(filename, freqs, duration_per_note, waveform='sine', volume=0.3):
    num_samples_per_note = int(sample_rate * duration_per_note)
    
    wav_filename = filename.replace('.mp3', '.wav')
    with wave.open(wav_filename, 'w') as wav_file:
        wav_file.setnchannels(1)
        wav_file.setsampwidth(2)
        wav_file.setframerate(sample_rate)
        
        for idx, freq in enumerate(freqs):
            for i in range(num_samples_per_note):
                t = float(i) / sample_rate
                phase = 2 * math.pi * freq * t
                
                if waveform == 'sine':
                    sample = math.sin(phase)
                elif waveform == 'triangle':
                    sample = 2.0 * abs(2.0 * (phase / (2 * math.pi) - math.floor(phase / (2 * math.pi) + 0.5))) - 1.0
                elif waveform == 'square':
                    sample = 1.0 if math.sin(phase) > 0 else -1.0
                
                # ADSR Envelope (Attack, Decay) for each note to make it plucky and satisfying
                env = 1.0
                if t < 0.01: # 10ms attack
                    env = t / 0.01
                elif t > duration_per_note - 0.02: # 20ms release
                    env = (duration_per_note - t) / 0.02
                else:
                    # slight decay for plucky sound
                    env = 1.0 - 0.4 * (t / duration_per_note)
                    
                # Smooth global fade out on the very last note
                if idx == len(freqs) - 1 and t > duration_per_note / 2:
                    env *= (duration_per_note - t) / (duration_per_note / 2)
                    
                value = int(sample * volume * env * 32767.0)
                wav_file.writeframesraw(struct.pack('<h', value))
                
    ffmpeg_cmd = [
        "./frontend/node_modules/ffmpeg-static/ffmpeg", "-y",
        "-i", wav_filename,
        "-codec:a", "libmp3lame", "-b:a", "192k",
        filename
    ]
    subprocess.run(ffmpeg_cmd, capture_output=True)
    os.remove(wav_filename)
    print(f"✅ Created Satisfying Voice: {filename}")

# 1. Happy: C5, E5, G5, C6 (Major Arpeggio) - Very satisfying "bling" sound
make_chord_arpeggio(
    "./frontend/public/assets/audio/meow_happy.mp3", 
    [523.25, 659.25, 783.99, 1046.50], 
    0.07, 
    'sine', 
    0.4
)

# 2. Sad: Eb5, C5, F#4 (Descending Minor/Diminished) - "Womp womp" sound
make_chord_arpeggio(
    "./frontend/public/assets/audio/meow_sad.mp3", 
    [622.25, 523.25, 369.99], 
    0.15, 
    'triangle', 
    0.3
)

# 3. Purr: Sparkling trill (C6, D6 alternating rapidly)
make_chord_arpeggio(
    "./frontend/public/assets/audio/neko_purr.mp3", 
    [1046.50, 1174.66, 1046.50, 1174.66, 1046.50, 1174.66, 1318.51], 
    0.04, 
    'sine', 
    0.3
)
