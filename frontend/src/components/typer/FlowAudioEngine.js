class FlowAudioEngine {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.isPlaying = false;
        this.isMuted = false;
        this.theme = 'default';
        
        // Synths and oscillators
        this.droneOscs = [];
        this.droneGain = null;
        this.bassOsc = null;
        this.bassGain = null;
        this.bassInterval = null;
        this.arpOsc = null;
        this.arpGain = null;
        this.arpInterval = null;
        this.drumInterval = null;

        this.comboLevel = 0;
        this.bpm = 110;
    }

    init() {
        if (this.ctx) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
        
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.5;
        
        this.muteGain = this.ctx.createGain();
        this.muteGain.gain.value = this.isMuted ? 0 : 1;
        
        this.masterFilter = this.ctx.createBiquadFilter();
        this.masterFilter.type = 'lowpass';
        this.masterFilter.frequency.value = 1000;
        
        this.masterGain.connect(this.muteGain);
        this.muteGain.connect(this.masterFilter);
        this.masterFilter.connect(this.ctx.destination);
    }

    setMuted(muted) {
        this.isMuted = muted;
        if (this.muteGain && this.ctx) {
            this.muteGain.gain.cancelScheduledValues(this.ctx.currentTime);
            this.muteGain.gain.linearRampToValueAtTime(muted ? 0 : 1, this.ctx.currentTime + 0.1);
        }
    }

    setTheme(themeId) {
        if (this.theme === themeId) return;
        this.theme = themeId;
        if (this.isPlaying) {
            // Stop loops without suspending AudioContext
            this.stopLoops();
            this.applyPhaseSettings();
            this.startDrone();
            this.startBassLoop();
            this.startDrumLoop();
            this.startArpLoop();
        }
    }

    // Stops all oscillators and intervals WITHOUT suspending AudioContext
    // Used by setTheme to hot-swap BGM while playing
    stopLoops() {
        if (this.droneOscs) {
            this.droneOscs.forEach(osc => { try { osc.stop(); } catch(e){} });
            this.droneOscs = [];
        }
        clearTimeout(this.bassInterval);
        clearTimeout(this.drumInterval);
        clearTimeout(this.arpInterval);
    }

    start() {
        if (!this.ctx) this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        if (this.isPlaying) return;
        this.isPlaying = true;

        this.comboLevel = 0;
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setValueAtTime(0.01, this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.6, this.ctx.currentTime + 2);
        this.masterFilter.frequency.setValueAtTime(800, this.ctx.currentTime);

        this.applyPhaseSettings();
        this.startDrone();
        this.startBassLoop();
        this.startDrumLoop();
        this.startArpLoop();
    }

    stop() {
        if (!this.isPlaying) return;
        this.isPlaying = false;
        
        if (this.masterGain && this.ctx) {
            this.masterGain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 1);
            setTimeout(() => {
                this.stopAll();
            }, 1000);
        } else {
            this.stopAll();
        }
    }

    stopAll() {
        if (this.droneOscs) {
            this.droneOscs.forEach(osc => { try { osc.stop(); } catch(e){} });
            this.droneOscs = [];
        }
        clearTimeout(this.bassInterval);
        clearTimeout(this.drumInterval);
        clearTimeout(this.arpInterval);
        if (this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend();
        }
    }

    updateCombo(combo) {
        if (!this.isPlaying || !this.ctx) return;
        
        let newLevel = 0;
        if (combo >= 50) newLevel = 4;
        else if (combo >= 30) newLevel = 3;
        else if (combo >= 10) newLevel = 2;
        else if (combo > 0) newLevel = 1;

        if (combo === 0 && this.comboLevel > 0) {
            this.masterFilter.frequency.cancelScheduledValues(this.ctx.currentTime);
            this.masterFilter.frequency.setValueAtTime(this.masterFilter.frequency.value, this.ctx.currentTime);
            this.masterFilter.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.1);
        }

        if (this.comboLevel !== newLevel) {
            this.comboLevel = newLevel;
            this.applyPhaseSettings();
        }
    }

    applyPhaseSettings() {
        const t = this.ctx.currentTime;
        let baseBpm = 100;
        if (this.theme === 'sakura') baseBpm = 70;
        else if (this.theme === 'default') baseBpm = 80;
        else if (this.theme === 'cyberpunk') baseBpm = 110;
        else baseBpm = 100;
        
        const isSakura = this.theme === 'sakura';
        
        // Phase 1 (Combo 0-9)
        if (this.comboLevel <= 1) {
            this.masterFilter.frequency.linearRampToValueAtTime(isSakura ? 600 : 800, t + 1);
            if (this.droneGain) this.droneGain.gain.linearRampToValueAtTime(0.4, t + 1);
            if (this.bassGain) this.bassGain.gain.linearRampToValueAtTime(0, t + 0.5);
            if (this.arpGain) this.arpGain.gain.linearRampToValueAtTime(0, t + 0.5);
            this.bpm = baseBpm;
        }
        // Phase 2 (Combo 10-29)
        else if (this.comboLevel === 2) {
            this.masterFilter.frequency.linearRampToValueAtTime(1500, t + 1);
            if (this.bassGain) this.bassGain.gain.linearRampToValueAtTime(isSakura ? 0.3 : 0.5, t + 1);
            if (this.arpGain) this.arpGain.gain.linearRampToValueAtTime(0, t + 0.5);
            this.bpm = baseBpm + (isSakura ? 5 : 10);
        }
        // Phase 3 (Combo 30-49)
        else if (this.comboLevel === 3) {
            this.masterFilter.frequency.linearRampToValueAtTime(isSakura ? 2500 : 4000, t + 1);
            if (this.bassGain) this.bassGain.gain.linearRampToValueAtTime(isSakura ? 0.4 : 0.6, t + 1);
            if (this.arpGain) this.arpGain.gain.linearRampToValueAtTime(0.2, t + 1);
            this.bpm = baseBpm + (isSakura ? 10 : 20);
        }
        // Phase 4 (Combo 50+)
        else if (this.comboLevel === 4) {
            this.masterFilter.frequency.linearRampToValueAtTime(isSakura ? 6000 : 12000, t + 1);
            if (this.bassGain) this.bassGain.gain.linearRampToValueAtTime(isSakura ? 0.5 : 0.7, t + 1);
            if (this.arpGain) this.arpGain.gain.linearRampToValueAtTime(0.5, t + 1);
            this.bpm = baseBpm + (isSakura ? 15 : 30);
        }
    }

    startDrone() {
        this.droneGain = this.ctx.createGain();
        this.droneGain.gain.value = 0.4;
        this.droneOscs = [];
        
        let freqs = [];
        let types = [];
        
        if (this.theme === 'sakura') {
            // Zen pads
            freqs = [110.00, 164.81, 55.00]; // A2, E3, A1
            types = ['sine', 'sine', 'triangle'];
        } else if (this.theme === 'default') {
            // Lo-Fi warm chords
            freqs = [130.81, 164.81, 196.00]; // C3, E3, G3 (Cmaj)
            types = ['triangle', 'sine', 'sine'];
        } else {
            // Cyberpunk
            freqs = [130.81, 196.00, 65.41]; // C3, G3, C2
            types = ['sine', 'sine', 'triangle'];
        }

        freqs.forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            osc.type = types[i];
            osc.frequency.value = f;
            osc.connect(this.droneGain);
            osc.start();
            this.droneOscs.push(osc);
        });
        
        this.droneGain.connect(this.masterGain);
    }

    startBassLoop() {
        this.bassGain = this.ctx.createGain();
        this.bassGain.gain.value = 0;
        this.bassGain.connect(this.masterGain);

        let step = 0;
        
        const playBass = () => {
            if (!this.isPlaying) return;
            if (this.comboLevel >= 2) {
                const t = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                
                if (this.theme === 'sakura') {
                    // Woodblock / Water drop
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(400, t);
                    osc.frequency.exponentialRampToValueAtTime(200, t + 0.1);
                    gain.gain.setValueAtTime(0.5, t);
                    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
                    osc.connect(gain);
                    gain.connect(this.bassGain);
                    osc.start(t);
                    osc.stop(t + 0.1);
                } else if (this.theme === 'default') {
                    // LoFi deep bass
                    osc.type = 'sine';
                    const notes = [65.41, 65.41, 87.31, 87.31]; // C2, F2
                    osc.frequency.value = notes[step % notes.length];
                    gain.gain.setValueAtTime(0.6, t);
                    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);
                    osc.connect(gain);
                    gain.connect(this.bassGain);
                    osc.start(t);
                    osc.stop(t + 0.4);
                } else {
                    // Cyberpunk
                    const notes = [65.41, 65.41, 77.78, 73.42]; // C2, C2, Eb2, D2
                    osc.type = 'sawtooth';
                    osc.frequency.value = notes[step % notes.length];
                    
                    const filter = this.ctx.createBiquadFilter();
                    filter.type = 'lowpass';
                    filter.frequency.setValueAtTime(200, t);
                    filter.frequency.exponentialRampToValueAtTime(800, t + 0.1);
                    filter.frequency.exponentialRampToValueAtTime(200, t + 0.3);

                    gain.gain.setValueAtTime(0.5, t);
                    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);

                    osc.connect(filter);
                    filter.connect(gain);
                    gain.connect(this.bassGain);
                    osc.start(t);
                    osc.stop(t + 0.3);
                }
            }
            step++;
            const intervalMs = (60 / this.bpm) * 1000 / 2; // 8th notes
            this.bassInterval = setTimeout(playBass, intervalMs);
        };
        playBass();
    }

    startDrumLoop() {
        let step = 0;
        const playDrum = () => {
            if (!this.isPlaying) return;
            const t = this.ctx.currentTime;
            const intervalMs = (60 / this.bpm) * 1000 / 4; // 16th notes
            
            if (this.comboLevel >= 3) {
                if (this.theme === 'sakura') {
                    // Sparse wind chimes / organic clicks
                    if (Math.random() > 0.8) {
                        const osc = this.ctx.createOscillator();
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(2000 + Math.random() * 2000, t);
                        const gain = this.ctx.createGain();
                        gain.gain.setValueAtTime(0.1, t);
                        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.2);
                        osc.connect(gain);
                        gain.connect(this.masterGain);
                        osc.start(t);
                        osc.stop(t + 0.2);
                    }
                } else if (this.theme === 'default') {
                    // LoFi beat
                    if (step % 8 === 0 || step % 8 === 3) {
                        // Soft Kick
                        const osc = this.ctx.createOscillator();
                        osc.frequency.setValueAtTime(100, t);
                        osc.frequency.exponentialRampToValueAtTime(0.01, t + 0.1);
                        const gain = this.ctx.createGain();
                        gain.gain.setValueAtTime(0.8, t);
                        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
                        osc.connect(gain);
                        gain.connect(this.masterGain);
                        osc.start(t);
                        osc.stop(t + 0.1);
                    }
                    if (step % 8 === 4) {
                        // Soft Snare
                        const bufferSize = this.ctx.sampleRate * 0.1;
                        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
                        const data = buffer.getChannelData(0);
                        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
                        const noise = this.ctx.createBufferSource();
                        noise.buffer = buffer;
                        const filter = this.ctx.createBiquadFilter();
                        filter.type = 'bandpass';
                        filter.frequency.value = 1000;
                        const gain = this.ctx.createGain();
                        gain.gain.setValueAtTime(0.5, t);
                        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
                        noise.connect(filter);
                        filter.connect(gain);
                        gain.connect(this.masterGain);
                        noise.start(t);
                    }
                } else {
                    // Cyberpunk
                    if (step % 4 === 0) {
                        // Kick
                        const osc = this.ctx.createOscillator();
                        osc.frequency.setValueAtTime(150, t);
                        osc.frequency.exponentialRampToValueAtTime(0.01, t + 0.1);
                        const gain = this.ctx.createGain();
                        gain.gain.setValueAtTime(1, t);
                        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
                        osc.connect(gain);
                        gain.connect(this.masterGain);
                        osc.start(t);
                        osc.stop(t + 0.1);
                    }
                    if (step % 2 === 1) {
                        // Hi-hat
                        const bufferSize = this.ctx.sampleRate * 0.05; 
                        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
                        const data = buffer.getChannelData(0);
                        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
                        const noise = this.ctx.createBufferSource();
                        noise.buffer = buffer;
                        const filter = this.ctx.createBiquadFilter();
                        filter.type = 'highpass';
                        filter.frequency.value = 7000;
                        const gain = this.ctx.createGain();
                        gain.gain.setValueAtTime(this.comboLevel >= 4 ? 0.3 : 0.1, t);
                        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.05);
                        noise.connect(filter);
                        filter.connect(gain);
                        gain.connect(this.masterGain);
                        noise.start(t);
                    }
                }
            }
            
            step++;
            this.drumInterval = setTimeout(playDrum, intervalMs);
        };
        playDrum();
    }

    startArpLoop() {
        this.arpGain = this.ctx.createGain();
        this.arpGain.gain.value = 0;
        
        const delay = this.ctx.createDelay();
        delay.delayTime.value = 0.3;
        const feedback = this.ctx.createGain();
        feedback.gain.value = 0.4;
        
        delay.connect(feedback);
        feedback.connect(delay);
        
        this.arpGain.connect(delay);
        this.arpGain.connect(this.masterGain);
        delay.connect(this.masterGain);

        let step = 0;
        let scale = [];
        
        const playArp = () => {
            if (!this.isPlaying) return;
            if (this.comboLevel >= 4) {
                const t = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                const filter = this.ctx.createBiquadFilter();
                
                if (this.theme === 'sakura') {
                    // Miyako-bushi scale (A, Bb, D, E, F)
                    scale = [220.00, 233.08, 293.66, 329.63, 349.23];
                    osc.type = 'sine';
                    const note = scale[Math.floor(Math.sin(step * 0.5) * 2.5 + 2.5)] * 2; // Octave up
                    osc.frequency.setValueAtTime(note, t);
                    
                    filter.type = 'lowpass';
                    filter.frequency.value = 2000;

                    gain.gain.setValueAtTime(0, t);
                    gain.gain.linearRampToValueAtTime(0.3, t + 0.1);
                    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);
                    
                    osc.connect(filter);
                    filter.connect(gain);
                    gain.connect(this.arpGain);
                    osc.start(t);
                    osc.stop(t + 0.4);
                } else if (this.theme === 'default') {
                    // LoFi Pentatonic Major
                    scale = [261.63, 293.66, 329.63, 392.00, 440.00]; // C D E G A
                    osc.type = 'triangle';
                    const note = scale[Math.floor(Math.sin(step * 1.2) * 2.5 + 2.5)];
                    osc.frequency.setValueAtTime(note, t);
                    
                    filter.type = 'lowpass';
                    filter.frequency.setValueAtTime(800, t);

                    gain.gain.setValueAtTime(0, t);
                    gain.gain.linearRampToValueAtTime(0.2, t + 0.05);
                    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
                    
                    osc.connect(filter);
                    filter.connect(gain);
                    gain.connect(this.arpGain);
                    osc.start(t);
                    osc.stop(t + 0.3);
                } else {
                    // Cyberpunk
                    scale = [261.63, 311.13, 349.23, 392.00, 466.16]; // C minor pentatonic
                    osc.type = 'square';
                    const note = scale[Math.floor(Math.sin(step * 1.5) * 2.5 + 2.5)] * 2;
                    osc.frequency.setValueAtTime(note, t);
                    
                    filter.type = 'lowpass';
                    filter.frequency.setValueAtTime(1000, t);
                    filter.frequency.exponentialRampToValueAtTime(3000, t + 0.05);
                    filter.frequency.exponentialRampToValueAtTime(500, t + 0.1);

                    gain.gain.setValueAtTime(0, t);
                    gain.gain.linearRampToValueAtTime(0.2, t + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);

                    osc.connect(filter);
                    filter.connect(gain);
                    gain.connect(this.arpGain);
                    osc.start(t);
                    osc.stop(t + 0.1);
                }
            }
            step++;
            const intervalMs = (60 / this.bpm) * 1000 / 4;
            this.arpInterval = setTimeout(playArp, intervalMs);
        };
        playArp();
    }
}

export const flowEngine = new FlowAudioEngine();
