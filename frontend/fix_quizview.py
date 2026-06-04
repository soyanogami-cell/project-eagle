import re

file_path = "/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/components/QuizView.js"

with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

start_idx = -1
for i, line in enumerate(lines):
    if "{/* Universal Audio Injection */}" in line:
        start_idx = i
        break

if start_idx == -1:
    print("Could not find Universal Audio Injection block.")
    exit(1)

# Find the end of the block (which should be around line 1961)
end_idx = start_idx
open_braces = 0
found_first_brace = False

for i in range(start_idx, len(lines)):
    line = lines[i]
    for char in line:
        if char == '{':
            open_braces += 1
            found_first_brace = True
        elif char == '}':
            open_braces -= 1
    
    if found_first_brace and open_braces == 0:
        end_idx = i
        break

print(f"Replacing lines {start_idx + 1} to {end_idx + 1}")

safe_block = """                        {/* Universal Audio Injection */}
                        {(question.audioKey || question.audioUrl || isNativeAudioForceMode || isListeningMode || category === 'listening') && question.type !== 'listening' && question.type !== 'counter' && (
                            <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                {(isNativeAudioForceMode || isListeningMode || category === 'listening') && !result && (
                                    <h3 style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>Listen to the audio and answer</h3>
                                )}
                                <audio 
                                    ref={audioRef} 
                                    controls 
                                    src={question.audioUrl || (question.audioKey ? `/assets/audio/${question.audioKey}.mp3` : `/assets/audio/voice_${question.id}.mp3`)} 
                                    controlsList="nodownload" 
                                    preload="auto" 
                                    style={{ width: '100%', maxWidth: '350px', outline: 'none', borderRadius: '30px', boxShadow: 'var(--shadow-sm)', backgroundColor: 'var(--panel-bg)', marginBottom: '15px' }} 
                                />

                                <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '15px' }}>
                                    {[ { label: '🐢', rate: 0.65 }, { label: '🚶', rate: 0.85 }, { label: '🐇', rate: 1.1 } ].map(speed => (
                                        <button 
                                            key={speed.rate} 
                                            className={`btn-base ${playbackRate === speed.rate ? 'btn-primary' : 'btn-outline'}`}
                                            onClick={() => { 
                                                setPlaybackRate(speed.rate); 
                                                if (audioRef.current) audioRef.current.playbackRate = speed.rate;
                                            }}
                                            style={{ padding: '8px 15px', borderRadius: '15px', fontSize: '0.9em' }}
                                            title={`Speed: ${speed.rate}x`}
                                        >
                                            {speed.label}
                                        </button>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '15px' }}>
                                    <button
                                        className="btn-base btn-outline"
                                        onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5); }}
                                        style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        ⏪ 5秒戻る
                                    </button>
                                    <button
                                        className="btn-base btn-outline"
                                        onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.min(audioRef.current.duration ? audioRef.current.duration : 999, audioRef.current.currentTime + 5); }}
                                        style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        5秒進む ⏩
                                    </button>
                                </div>
                            </div>
                        )}
"""

lines[start_idx:end_idx + 1] = [safe_block]

with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(lines)

print("Replacement successful.")
