import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

// Available Zen Garden items in the shop
const ZEN_SHOP_ITEMS = [
  { id: 'item_gravel', name: '砂紋砂 (Raked Gravel)', cost: 20, emoji: '🌀', type: 'gravel', description: 'Classic concentric rings raked in white gravel sand.' },
  { id: 'item_moss_stone', name: '苔石 (Mossy Stone)', cost: 35, emoji: '🪨', type: 'stone', description: 'Tranquil weathered stone wrapped in soft green moss.' },
  { id: 'item_lantern', name: '石灯篭 (Stone Lantern)', cost: 60, emoji: '🏮', type: 'lantern', description: 'A traditional carved stone lantern providing soft glow.' },
  { id: 'item_bonsai', name: 'ミニ盆栽 (Mini Bonsai)', cost: 90, emoji: '🪴', type: 'bonsai', description: 'Artfully pruned miniature pine tree, symbolizing longevity.' },
  { id: 'item_sakura_tree', name: '桜の盆栽 (Sakura Bonsai)', cost: 130, emoji: '🌸', type: 'sakura', description: 'Beautiful dwarf cherry tree casting delicate pink petals.' }
];

export default function ZenGarden({ onClose }) {
  const { user, coins, setCoins, uiLang } = useContext(AppContext);
  
  // Placed items in a freeform coordinate system (Task 144)
  const [placedItems, setPlacedItems] = useState([]);
  const [inventory, setInventory] = useState([]); // Array of item IDs owned (e.g. ['item_gravel'])
  const [selectedPlacementItem, setSelectedPlacementItem] = useState(null); // Active item in inventory selected to place
  const [focusedPlacedItemIndex, setFocusedPlacedItemIndex] = useState(null); // focused index for rotation/deletion
  const [currentSeason, setCurrentSeason] = useState('spring'); // 'spring' | 'summer' | 'autumn' | 'winter' (Task 141)
  const [showShop, setShowShop] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved' | 'saving' | 'error'
  
  // Breathing guide state (Task 149)
  const [breathPhase, setBreathPhase] = useState('Inhale'); // 'Inhale' | 'Hold' | 'Exhale'
  const [breathValue, setBreathValue] = useState(1.0); // scales circle

  // Canvas Refs
  const weatherCanvasRef = useRef(null);
  const sandCanvasRef = useRef(null);
  
  // Drawing states for Sand Raking Canvas (Task 143)
  const [isDrawing, setIsDrawing] = useState(false);
  const lastDrawPos = useRef({ x: 0, y: 0 });

  // Sound Synth engine states (Task 142)
  const [ambientSound, setAmbientSound] = useState(false);
  const [isAudioInitialized, setIsAudioInitialized] = useState(false);

  // Load garden configuration from Firestore on mount
  useEffect(() => {
    loadGardenData();
  }, [user]);

  // Breathing Circle Phase Interval (Task 149)
  useEffect(() => {
    const intervals = {
      'Inhale': 4000,
      'Hold': 4000,
      'Exhale': 4000
    };

    const runBreathingCycle = () => {
      setBreathPhase(prev => {
        if (prev === 'Inhale') return 'Hold';
        if (prev === 'Hold') return 'Exhale';
        return 'Inhale';
      });
    };

    const timer = setTimeout(runBreathingCycle, intervals[breathPhase]);
    return () => clearTimeout(timer);
  }, [breathPhase]);

  // Smooth breathing scale animation
  useEffect(() => {
    let frameId;
    const start = Date.now();
    const duration = 4000;

    const animate = () => {
      const elapsed = (Date.now() - start) % duration;
      const progress = elapsed / duration;

      if (breathPhase === 'Inhale') {
        // scale from 1.0 to 1.7
        setBreathValue(1.0 + progress * 0.7);
      } else if (breathPhase === 'Hold') {
        setBreathValue(1.7);
      } else {
        // scale from 1.7 to 1.0
        setBreathValue(1.7 - progress * 0.7);
      }
      frameId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(frameId);
  }, [breathPhase]);

  // 1. Weather Canvas Particle Render Loop (Task 141)
  useEffect(() => {
    const canvas = weatherCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initializing particles depending on the active season
    let particles = [];
    const maxParticles = 80;

    const makeParticle = (initY = false) => {
      return {
        x: Math.random() * width,
        y: initY ? Math.random() * height : -10,
        size: Math.random() * 5 + 3,
        speedY: Math.random() * 1.5 + 0.8,
        speedX: Math.random() * 1.2 - 0.6,
        angle: Math.random() * Math.PI * 2,
        spin: Math.random() * 0.05 - 0.025,
        opacity: Math.random() * 0.4 + 0.4
      };
    };

    // Pre-fill
    for (let i = 0; i < maxParticles; i++) {
      particles.push(makeParticle(true));
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, index) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.angle += p.spin;

        // Reset if out of bounds
        if (p.y > height + 10 || p.x < -10 || p.x > width + 10) {
          particles[index] = makeParticle();
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;

        if (currentSeason === 'spring') {
          // Pink Sakura Petals
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = '#fbcfe8';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.3, p.size * 0.8, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (currentSeason === 'summer') {
          // Rainy Drops & Ripples on hitting the floor
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.speedX * 3, p.y + p.size * 2);
          ctx.stroke();

          // Chance to trigger ripple
          if (p.y > height - 120 && Math.random() < 0.015) {
            ctx.strokeStyle = 'rgba(186, 230, 253, 0.15)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.random() * 18 + 5, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (currentSeason === 'autumn') {
          // Orange Maple Leaves (Momiji)
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.opacity > 0.6 ? '#f97316' : '#ea580c';
          
          // Draw simplified leaf star shape
          ctx.beginPath();
          for (let k = 0; k < 5; k++) {
            ctx.lineTo(Math.cos((18 + k * 72) * Math.PI / 180) * p.size, Math.sin((18 + k * 72) * Math.PI / 180) * p.size);
            ctx.lineTo(Math.cos((54 + k * 72) * Math.PI / 180) * (p.size * 0.4), Math.sin((54 + k * 72) * Math.PI / 180) * (p.size * 0.4));
          }
          ctx.closePath();
          ctx.fill();
        } else if (currentSeason === 'winter') {
          // Quiet white Snow particles
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      animationId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [currentSeason]);

  // Initialize the Sand Raking Canvas and restore any saved raked tracks (Task 143)
  useEffect(() => {
    const canvas = sandCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Fill background with elegant dry gravel sand textured color
    ctx.fillStyle = '#eae6dc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add dynamic subtle sand grit pattern
    for (let i = 0; i < canvas.width; i += 4) {
      for (let j = 0; j < canvas.height; j += 4) {
        if (Math.random() < 0.12) {
          ctx.fillStyle = 'rgba(0,0,0,0.035)';
          ctx.fillRect(i, j, 1.5, 1.5);
        }
      }
    }

    // Load saved sand drawing if any
    const savedSand = localStorage.getItem('zenRakedSand');
    if (savedSand) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0);
      };
      img.src = savedSand;
    }
  }, []);

  // Web Audio Dynamic Physical Synthesizers (Task 142)
  const playSoundEffect = (type) => {
    if (!('AudioContext' in window || 'webkitAudioContext' in window)) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === 'temple_bell') {
      // Deep fundamental + metallic upper harmonics with long decay
      const freqs = [118, 236, 305, 472, 595, 710];
      const gains = [0.45, 0.28, 0.16, 0.08, 0.04, 0.02];

      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);

        gain.gain.setValueAtTime(gains[i], now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5); // long sustain decay

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 5.0);
      });
    } else if (type === 'wind_chime') {
      // Dynamic cluster of high-pitched chime tones
      const chimeCount = 3;
      for (let i = 0; i < chimeCount; i++) {
        const delay = i * 0.3 + Math.random() * 0.15;
        const freq = 1350 + Math.random() * 600;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.15, now + delay + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 1.6); // ring resonance

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 1.8);
      }
    } else if (type === 'shishi_odoshi') {
      // Wood strike clack + water bend sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.1); // bend down

      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      // Lowpass filtered noise for transient strike texture
      const bufferSize = ctx.sampleRate * 0.15;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(400, now);
      filter.Q.setValueAtTime(2.5, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.4, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      osc.start(now);
      noise.start(now);
      osc.stop(now + 0.25);
      noise.stop(now + 0.25);
    }
  };

  const loadGardenData = async () => {
    if (!user) {
      // Local fallback
      const localPlaced = localStorage.getItem('zenPlacedItems');
      const localInv = localStorage.getItem('zenGardenInventory');
      if (localPlaced) setPlacedItems(JSON.parse(localPlaced));
      if (localInv) setInventory(JSON.parse(localInv));
      return;
    }

    try {
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.zenPlacedItems) setPlacedItems(data.zenPlacedItems);
        if (data.zenGardenInventory) setInventory(data.zenGardenInventory);
      }
    } catch (e) {
      console.error('Error fetching Zen garden:', e);
    }
  };

  const saveGardenData = async (newPlaced, newInventory) => {
    setSaveStatus('saving');
    if (!user) {
      localStorage.setItem('zenPlacedItems', JSON.stringify(newPlaced));
      localStorage.setItem('zenGardenInventory', JSON.stringify(newInventory));
      setSaveStatus('saved');
      return;
    }

    try {
      const docRef = doc(db, 'users', user.uid);
      await setDoc(
        docRef,
        {
          zenPlacedItems: newPlaced,
          zenGardenInventory: newInventory
        },
        { merge: true }
      );
      setSaveStatus('saved');
    } catch (e) {
      console.error('Error saving Zen garden:', e);
      setSaveStatus('error');
    }
  };

  const handleBuyItem = (shopItem) => {
    const currentCoins = coins || 0;
    if (currentCoins < shopItem.cost) {
      alert(uiLang === 'en' ? 'Not enough G-Coins!' : 'G-Coinが不足しています！');
      return;
    }

    // Deduct coins & Add to inventory
    const updatedCoins = currentCoins - shopItem.cost;
    const updatedInventory = [...inventory, shopItem.id];
    
    setCoins(updatedCoins);
    setInventory(updatedInventory);
    saveGardenData(placedItems, updatedInventory);

    if (user) {
      setDoc(doc(db, 'users', user.uid), { coins: updatedCoins }, { merge: true });
    }
  };

  // Sand Drawing raking event handler (Task 143)
  const getCanvasCoords = (e) => {
    const canvas = sandCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    // Support touch events
    if (e.touches && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e) => {
    if (selectedPlacementItem) return; // ignore drawing if placing item
    setIsDrawing(true);
    const coords = getCanvasCoords(e);
    lastDrawPos.current = coords;
  };

  const drawSand = (e) => {
    if (!isDrawing || selectedPlacementItem) return;
    const canvas = sandCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const coords = getCanvasCoords(e);

    ctx.save();
    
    // Setup authentic Zen sand groove drawing properties (shadowed ridges)
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(40, 35, 25, 0.3)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 2;

    // Draw main dark groove channel
    ctx.strokeStyle = '#dfd9cd';
    ctx.beginPath();
    ctx.moveTo(lastDrawPos.current.x, lastDrawPos.current.y);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();

    // Draw secondary inner highlight peak for authentic ridges
    ctx.lineWidth = 6;
    ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
    ctx.shadowOffsetY = -2;
    ctx.shadowOffsetX = -1;
    ctx.strokeStyle = '#f5f3ef';
    ctx.beginPath();
    ctx.moveTo(lastDrawPos.current.x, lastDrawPos.current.y);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();

    ctx.restore();

    lastDrawPos.current = coords;
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    
    // Save sand texture layout locally
    const canvas = sandCanvasRef.current;
    if (canvas) {
      localStorage.setItem('zenRakedSand', canvas.toDataURL());
    }
  };

  const clearSandCanvas = () => {
    const canvas = sandCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#eae6dc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grit noise
    for (let i = 0; i < canvas.width; i += 4) {
      for (let j = 0; j < canvas.height; j += 4) {
        if (Math.random() < 0.12) {
          ctx.fillStyle = 'rgba(0,0,0,0.035)';
          ctx.fillRect(i, j, 1.5, 1.5);
        }
      }
    }
    localStorage.removeItem('zenRakedSand');
  };

  // Freeform Item Placer (Task 144)
  const handleSandCanvasClick = (e) => {
    if (!selectedPlacementItem) return;
    
    const coords = getCanvasCoords(e);
    const newItem = {
      id: selectedPlacementItem.id,
      emoji: selectedPlacementItem.emoji,
      name: selectedPlacementItem.name,
      x: coords.x,
      y: coords.y,
      rotation: 0 // initial 0 degrees rotation
    };

    const newPlaced = [...placedItems, newItem];
    
    // Remove placed item from local inventory list (just one copy)
    const updatedInventory = [...inventory];
    const invIndex = updatedInventory.indexOf(selectedPlacementItem.id);
    if (invIndex > -1) {
      updatedInventory.splice(invIndex, 1);
    }

    setPlacedItems(newPlaced);
    setInventory(updatedInventory);
    setSelectedPlacementItem(null);
    setFocusedPlacedItemIndex(newPlaced.length - 1);
    
    saveGardenData(newPlaced, updatedInventory);
  };

  const handlePlacedItemClick = (e, index) => {
    e.stopPropagation();
    setFocusedPlacedItemIndex(index === focusedPlacedItemIndex ? null : index);
  };

  const rotateFocusedItem = () => {
    if (focusedPlacedItemIndex === null) return;
    const list = [...placedItems];
    const current = list[focusedPlacedItemIndex];
    
    // increment rotation by 45 degrees
    list[focusedPlacedItemIndex] = {
      ...current,
      rotation: (current.rotation + 45) % 360
    };

    setPlacedItems(list);
    saveGardenData(list, inventory);
  };

  const deleteFocusedItem = () => {
    if (focusedPlacedItemIndex === null) return;
    const list = [...placedItems];
    const removed = list.splice(focusedPlacedItemIndex, 1)[0];

    const updatedInventory = [...inventory, removed.id];

    setPlacedItems(list);
    setInventory(updatedInventory);
    setFocusedPlacedItemIndex(null);
    saveGardenData(list, updatedInventory);
  };

  const toggleAmbientSound = () => {
    setAmbientSound(!ambientSound);
    if (!ambientSound) {
      if ('AudioContext' in window || 'webkitAudioContext' in window) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        
        // Gentle noise buffer
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        // Bandpass filter to make it sound like gentle wind/ocean waves
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 350;
        filter.Q.value = 0.8;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.012, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        whiteNoise.start();
        
        window.zenAudioContext = ctx;
        window.zenNoiseSource = whiteNoise;
      }
    } else {
      if (window.zenNoiseSource) {
        try {
          window.zenNoiseSource.stop();
          window.zenAudioContext.close();
        } catch (e) {}
      }
    }
  };

  const zenGardenStyles = `
    .zen-backdrop {
      background: radial-gradient(circle at top, #0f172a 0%, #060919 100%) !important;
      backdrop-filter: blur(20px) !important;
      font-family: 'Outfit', 'Inter', sans-serif !important;
    }
    .zen-shop-card {
      background: rgba(12, 16, 36, 0.4) !important;
      border: 1px solid rgba(255, 255, 255, 0.04) !important;
      border-radius: 16px !important;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    }
    .zen-shop-card:hover {
      background: rgba(16, 185, 129, 0.05) !important;
      border-color: rgba(16, 185, 129, 0.2) !important;
      transform: translateY(-2px) !important;
    }
    .zen-btn-buy {
      background: rgba(16, 185, 129, 0.1) !important;
      border: 1px solid rgba(16, 185, 129, 0.3) !important;
      color: #34d399 !important;
      transition: all 0.2s ease !important;
    }
    .zen-btn-buy:hover {
      background: rgba(16, 185, 129, 0.2) !important;
      transform: scale(1.05) !important;
    }
    .zen-inventory-btn {
      aspect-ratio: 1 / 1 !important;
      border-radius: 12px !important;
      border: 1px solid rgba(255, 255, 255, 0.05) !important;
      background: rgba(255, 255, 255, 0.03) !important;
      transition: all 0.25s ease !important;
    }
    .zen-inventory-btn:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      transform: scale(1.03) !important;
    }
    .zen-inventory-btn-selected {
      background: rgba(56, 189, 248, 0.15) !important;
      border-color: #38bdf8 !important;
      box-shadow: 0 0 15px rgba(56, 189, 248, 0.3) !important;
      transform: scale(1.05) !important;
    }
    .season-btn {
      transition: all 0.2s;
    }
    .season-btn-active {
      background: rgba(0, 255, 135, 0.15) !important;
      border-color: #00FF87 !important;
      color: #00FF87 !important;
      box-shadow: 0 0 12px rgba(0, 255, 135, 0.25);
    }
    .placed-item {
      cursor: grab;
      user-select: none;
      transition: outline 0.2s;
    }
    .placed-item-focused {
      outline: 2px dashed #00FF87;
      border-radius: 50%;
      box-shadow: 0 0 15px rgba(0, 255, 135, 0.5);
    }
    .sound-btn {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #fff;
      padding: 10px 14px;
      border-radius: 12px;
      cursor: pointer;
      font-weight: bold;
      font-size: 0.82rem;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sound-btn:hover {
      background: rgba(96, 239, 255, 0.1);
      border-color: #60efff;
      transform: translateY(-2px);
    }
    .sound-btn:active {
      transform: translateY(0);
    }
    .zen-scrollbar::-webkit-scrollbar {
      width: 6px !important;
    }
    .zen-scrollbar::-webkit-scrollbar-track {
      background: transparent !important;
    }
    .zen-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.1) !important;
      border-radius: 10px !important;
    }
  `;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 zen-backdrop z-[9999] flex flex-col items-center justify-start overflow-y-auto px-4 py-8 text-white select-none"
      style={{ zIndex: 9999 }}
    >
      <style>{zenGardenStyles}</style>

      {/* Dynamic Weather canvas (Task 141) */}
      <canvas
        ref={weatherCanvasRef}
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          pointerEvents: 'none',
          zIndex: 5
        }}
      />

      {/* Header */}
      <div style={{ width: '100%', maxWidth: '960px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', zIndex: 20 }}>
        <div>
          <span style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#34d399', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: '0.75rem', padding: '4px 12px', borderRadius: '9999px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            🧘 Daily Habits & Zen
          </span>
          <h1 style={{ fontSize: '1.6rem', fontWeight: '900', background: 'linear-gradient(to right, #34d399, #60efff, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginTop: '4px' }}>
            枯山水・禅のアリーナ園 <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#9ca3af', display: 'inline-block', marginLeft: '8px' }}>(Zen Garden Sandbox)</span>
          </h1>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Ambient Wind Loop */}
          <button
            onClick={toggleAmbientSound}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: ambientSound ? '1px solid #34d399' : '1px solid rgba(255, 255, 255, 0.1)',
              background: ambientSound ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.03)',
              color: ambientSound ? '#fff' : '#9ca3af',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            title="Toggle Ambient Wind"
          >
            {ambientSound ? '🍃' : '🔇'}
          </button>

          <button
            onClick={onClose}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '1.125rem',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Season Selection Tabs (Task 141) */}
      <div style={{
        display: 'flex',
        gap: '10px',
        width: '100%',
        maxWidth: '960px',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '16px',
        padding: '6px 12px',
        marginBottom: '20px',
        zIndex: 20
      }}>
        {['spring', 'summer', 'autumn', 'winter'].map((season) => (
          <button
            key={season}
            onClick={() => setCurrentSeason(season)}
            className={`season-btn ${currentSeason === season ? 'season-btn-active' : ''}`}
            style={{
              flex: 1,
              background: 'transparent',
              border: '1px solid transparent',
              color: 'rgba(255,255,255,0.5)',
              padding: '10px 0',
              borderRadius: '12px',
              fontWeight: '800',
              cursor: 'pointer',
              textTransform: 'uppercase',
              fontSize: '0.85rem'
            }}
          >
            {season === 'spring' ? '🌸 Spring' : season === 'summer' ? '🌧️ Summer' : season === 'autumn' ? '🍁 Autumn' : '❄️ Winter'}
          </button>
        ))}
      </div>

      {/* Main Grid Section */}
      <div style={{ width: '100%', maxWidth: '960px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', alignItems: 'stretch', zIndex: 20 }}>
        
        {/* Left Side: Shop Panel */}
        <div style={{ backgroundColor: 'rgba(16, 22, 48, 0.65)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', backdropFilter: 'blur(20px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '8px', marginBottom: '4px' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: '900', color: '#6ee7b7', margin: 0 }}>
              🛍️ 庭園ショップ (Zen Shop)
            </h3>
            <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#fbbf24', backgroundColor: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '2px 10px', borderRadius: '9999px' }}>
              🪙 {coins || 0}G
            </span>
          </div>

          <div className="zen-scrollbar" style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '250px', overflowY: 'auto', paddingRight: '4px' }}>
            {ZEN_SHOP_ITEMS.map((si) => (
              <div
                key={si.id}
                className="zen-shop-card"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', padding: '12px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '1.8rem', backgroundColor: 'rgba(255, 255, 255, 0.03)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {si.emoji}
                  </span>
                  <div style={{ textAlign: 'left' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'block' }}>{si.name}</span>
                    <span style={{ fontSize: '10px', color: '#9ca3af', display: 'block', lineHeight: '1.25' }}>
                      {si.description}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleBuyItem(si)}
                  className="zen-btn-buy"
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontSize: '0.72rem', fontWeight: '900', padding: '8px 12px', borderRadius: '12px', cursor: 'pointer' }}
                >
                  <span>BUY</span>
                  <span style={{ fontSize: '9px', color: '#fbbf24', fontWeight: '800' }}>{si.cost}G</span>
                </button>
              </div>
            ))}
          </div>

          {/* Web Audio Dynamic Synth Soundboard (Task 142) */}
          <div style={{ marginTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '15px' }}>
            <h4 style={{ fontSize: '0.82rem', fontWeight: '900', color: '#60efff', marginBottom: '10px', marginTop: 0 }}>
              🔔 SYNTHESIZER SOUNDBOARD (音響合成)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button className="sound-btn" onClick={() => playSoundEffect('shishi_odoshi')}>
                <span>🎋</span> 鹿おどし (Shishi-odoshi)
              </button>
              <button className="sound-btn" onClick={() => playSoundEffect('wind_chime')}>
                <span>🎐</span> 南部鉄器風鈴 (Wind Chime)
              </button>
              <button className="sound-btn" onClick={() => playSoundEffect('temple_bell')}>
                <span>🔔</span> お寺の梵鐘 (Temple Bell)
              </button>
            </div>
          </div>
        </div>

        {/* Middle: Canvas Sandbox Plot & Drawing Sand Canvas (Task 143, 144) */}
        <div style={{ backgroundColor: 'rgba(16, 22, 48, 0.65)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '24px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '440px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', backdropFilter: 'blur(20px)' }}>
          <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: '#9ca3af', marginBottom: '16px', borderBottom: '1px solid rgba(255, 255, 255, 0.04)', paddingBottom: '8px' }}>
            <span>Freeform Sandbox Garden Canvas</span>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                onClick={clearSandCanvas}
                style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  color: '#f87171',
                  borderRadius: '6px',
                  padding: '2px 8px',
                  fontSize: '9px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Clear Sand Lines
              </button>
              <span style={{ color: saveStatus === 'saved' ? '#34d399' : '#fbbf24', fontWeight: 'bold' }}>
                {saveStatus === 'saved' ? '✓ Auto-Saved' : '⚙️ Syncing...'}
              </span>
            </div>
          </div>

          {/* Combined Sand Drawing & Freeform Placed items Sandbox Area */}
          <div
            style={{
              position: 'relative',
              width: '400px',
              height: '400px',
              borderRadius: '20px',
              border: '2px solid rgba(255,255,255,0.06)',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              cursor: selectedPlacementItem ? 'crosshair' : 'default'
            }}
            onClick={handleSandCanvasClick}
          >
            {/* Base Raked Sand Canvas Drawing Layer */}
            <canvas
              ref={sandCanvasRef}
              width={400}
              height={400}
              onMouseDown={startDrawing}
              onMouseMove={drawSand}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={drawSand}
              onTouchEnd={stopDrawing}
              style={{
                display: 'block',
                width: '400px',
                height: '400px'
              }}
            />

            {/* Placed Interactive items Sandbox Layer (Task 144) */}
            {placedItems.map((item, index) => {
              const isFocused = index === focusedPlacedItemIndex;
              return (
                <div
                  key={index}
                  onClick={(e) => handlePlacedItemClick(e, index)}
                  className={`placed-item ${isFocused ? 'placed-item-focused' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${item.x - 20}px`,
                    top: `${item.y - 20}px`,
                    fontSize: '2.5rem',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `rotate(${item.rotation}deg)`,
                    transition: 'transform 0.15s ease',
                    zIndex: 10
                  }}
                  title="Click to select/rotate/remove"
                >
                  {item.emoji}
                </div>
              );
            })}
          </div>

          {/* Sandbox Help/Selection control */}
          <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '16px', textAlign: 'center', lineHeight: '1.4', maxWidth: '340px' }}>
            {selectedPlacementItem ? (
              <span style={{ color: '#60efff', fontWeight: 'bold', display: 'block' }}>
                👉 Click anywhere on the dry sand canvas above to place your {selectedPlacementItem.emoji} {selectedPlacementItem.name}!
              </span>
            ) : focusedPlacedItemIndex !== null ? (
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}>
                <span>Selected: {placedItems[focusedPlacedItemIndex]?.emoji}</span>
                <button
                  onClick={rotateFocusedItem}
                  style={{ background: 'rgba(96,239,255,0.15)', border: '1px solid #60efff', color: '#60efff', borderRadius: '8px', padding: '4px 10px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  🔄 Rotate 45°
                </button>
                <button
                  onClick={deleteFocusedItem}
                  style={{ background: 'rgba(244,63,94,0.15)', border: '1px solid #f43f5e', color: '#f43f5e', borderRadius: '8px', padding: '4px 10px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  ❌ Remove
                </button>
              </div>
            ) : (
              <span>💡 Drag your mouse/touch on dry sand to rake ripple textures. Click placed items to adjust rotation or remove.</span>
            )}
          </div>
        </div>

        {/* Right Side: Placed items Inventory List & Breathing Guide */}
        <div style={{ backgroundColor: 'rgba(16, 22, 48, 0.65)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', backdropFilter: 'blur(20px)' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: '900', color: '#7dd3fc', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '8px', marginBottom: '4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: 0 }}>
            <span>📦 所持品 (My Purchased Inventory)</span>
            <span style={{ backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '2px 8px', borderRadius: '4px', fontSize: '10px' }}>
              {inventory.length} items
            </span>
          </h3>

          {inventory.length === 0 ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#4b5563', padding: '20px 10px' }}>
              <span style={{ fontSize: '2rem', display: 'block', marginBottom: '8px' }}>📥</span>
              <p style={{ fontSize: '0.75rem', margin: 0, color: '#9ca3af', lineHeight: '1.4' }}>
                Inventory is empty. Go buy rocks, lanterns, or bonsai trees from the shop to build your garden!
              </p>
            </div>
          ) : (
            <div className="zen-scrollbar" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '8px', maxHeight: '120px', overflowY: 'auto', paddingRight: '4px' }}>
              {inventory.map((itemId, idx) => {
                const shopItem = ZEN_SHOP_ITEMS.find((s) => s.id === itemId);
                if (!shopItem) return null;

                const isSelected = selectedPlacementItem?.id === itemId;

                return (
                  <button
                    key={`${itemId}-${idx}`}
                    onClick={() => setSelectedPlacementItem(shopItem)}
                    className={`zen-inventory-btn ${isSelected ? 'zen-inventory-btn-selected' : ''}`}
                    style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                    title={shopItem.name}
                  >
                    {shopItem.emoji}
                  </button>
                );
              })}
            </div>
          )}

          {/* Mindfulness breathing guide circle (Task 149) */}
          <div style={{
            marginTop: 'auto',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '20px',
            padding: '20px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: '900', color: '#a855f7', marginTop: 0, marginBottom: '14px', letterSpacing: '0.5px' }}>
              🧘 MINDFULNESS BREATHING (呼吸調整)
            </h4>
            
            {/* Expanding breathing target circle */}
            <div style={{
              width: '120px',
              height: '120px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                background: breathPhase === 'Inhale' ? 'rgba(0,255,135,0.1)' : breathPhase === 'Hold' ? 'rgba(251,191,36,0.1)' : 'rgba(168,85,247,0.1)',
                border: `2px solid ${breathPhase === 'Inhale' ? '#00FF87' : breathPhase === 'Hold' ? '#fbbf24' : '#a855f7'}`,
                boxShadow: `0 0 25px ${breathPhase === 'Inhale' ? '#00ff8788' : breathPhase === 'Hold' ? '#fbbf2488' : '#a855f788'}`,
                transform: `scale(${breathValue})`,
                transition: 'all 0.1s linear'
              }} />
              
              <div style={{ zIndex: 5, fontSize: '0.85rem', fontWeight: '900', textTransform: 'uppercase', color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
                {breathPhase === 'Inhale' ? '吸う (Inhale)' : breathPhase === 'Hold' ? '止める (Hold)' : '吐く (Exhale)'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Instructions / Quotes */}
      <div style={{ width: '100%', maxWidth: '960px', backgroundColor: 'rgba(16, 22, 48, 0.65)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '20px', padding: '16px', marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: '#9ca3af', zIndex: 20, backdropFilter: 'blur(20px)' }}>
        <span>🧘 "In the tranquility of the raked sand, find the clarity of Japanese study."</span>
        <button
          onClick={onClose}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            color: '#fff',
            fontWeight: 'bold',
            padding: '8px 24px',
            fontSize: '0.75rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          Return to Academy
        </button>
      </div>
    </motion.div>
  );
}
