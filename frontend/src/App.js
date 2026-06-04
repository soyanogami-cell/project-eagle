import React, { useContext, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppProvider, AppContext } from './contexts/AppContext';
import { SmileyProvider } from './contexts/SmileyContext';
// SmileyCharacter removed — :) is now rendered via BabyEagle companion system

// === Static imports: Only critical-path components ===
import LandingPageView from './components/LandingPageView';
import DailyBonusModal from './components/DailyBonusModal';
import WelcomeTutorial from './components/WelcomeTutorial';
import LiveMascotCompanion from './components/LiveMascotCompanion';
import Navigation from './components/Navigation';
import { AuthView } from './components/AuthViews';
import { AnimatePresence } from 'framer-motion';
import HarukaCutIn from './components/HarukaCutIn';
import HarukaPresentModal from './components/HarukaPresentModal';
import HarukaWelcomeModal from './components/HarukaWelcomeModal';

// === Lazy-loaded views (code-split into separate chunks) ===
const LegalPageView = React.lazy(() => import('./components/LegalPageView'));
const GuidePageView = React.lazy(() => import('./components/GuidePageView'));
const JlptN3GrammarGuide = React.lazy(() => import('./components/JlptN3GrammarGuide'));
const N5GuidePage = React.lazy(() => import('./components/N5GuidePage'));
const N4GuidePage = React.lazy(() => import('./components/N4GuidePage'));
const N3GuidePage = React.lazy(() => import('./components/N3GuidePage'));
const N2GuidePage = React.lazy(() => import('./components/N2GuidePage'));
const N1GuidePage = React.lazy(() => import('./components/N1GuidePage'));
const JlptStarQuestionsGuide = React.lazy(() => import('./components/JlptStarQuestionsGuide'));
const JlptTextGrammarGuide = React.lazy(() => import('./components/JlptTextGrammarGuide'));
const JlptTimeCalculator = React.lazy(() => import('./components/JlptTimeCalculator'));
const ToeicTimeCalculator = React.lazy(() => import('./components/ToeicTimeCalculator'));
const JlptExamTipsGuide = React.lazy(() => import('./components/JlptExamTipsGuide'));
const ToeicExamTipsGuide = React.lazy(() => import('./components/ToeicExamTipsGuide'));
const JlptScorePredictor = React.lazy(() => import('./components/JlptScorePredictor'));
const ToeicScorePredictor = React.lazy(() => import('./components/ToeicScorePredictor'));
const JlptPressureTrainer = React.lazy(() => import('./components/JlptPressureTrainer'));
const ToeicPressureTrainer = React.lazy(() => import('./components/ToeicPressureTrainer'));
const JlptStudyRoadmap = React.lazy(() => import('./components/JlptStudyRoadmap'));
const ToeicStudyRoadmap = React.lazy(() => import('./components/ToeicStudyRoadmap'));
const ToeicPartGuidePage = React.lazy(() => import('./components/ToeicPartGuidePage'));
const EikenGuidePage = React.lazy(() => import('./components/EikenGuidePage'));
const KanaCharGuidePage = React.lazy(() => import('./components/KanaCharGuidePage'));
const KanjiSeoPage = React.lazy(() => import('./components/KanjiSeoPage'));
const ToeicVocabSeoPage = React.lazy(() => import('./components/ToeicVocabSeoPage'));
const JlptVocabSeoPage = React.lazy(() => import('./components/JlptVocabSeoPage'));
const EikenVocabSeoPage = React.lazy(() => import('./components/EikenVocabSeoPage'));
const GrammarSeoPage = React.lazy(() => import('./components/GrammarSeoPage'));
const QuizSeoPage = React.lazy(() => import('./components/QuizSeoPage'));
const MockSeoPage = React.lazy(() => import('./components/MockSeoPage'));
const HubSeoPage = React.lazy(() => import('./components/HubSeoPage'));
const SpecialSeoPage = React.lazy(() => import('./components/SpecialSeoPage'));
const Eiken4SimulatorView = React.lazy(() => import('./components/Eiken4SimulatorView'));
const QuizView = React.lazy(() => import('./components/QuizView'));
const ExamView = React.lazy(() => import('./components/ExamView'));
const DashboardView = React.lazy(() => import('./components/DashboardView'));
const MemoryView = React.lazy(() => import('./components/MemoryView'));
const AdminView = React.lazy(() => import('./components/AdminView'));
const ListeningView = React.lazy(() => import('./components/ListeningView'));
const RoleplayHubView = React.lazy(() => import('./components/RoleplayHubView'));
const KanjiReadingView = React.lazy(() => import('./components/KanjiReadingView'));
const SpeakingView = React.lazy(() => import('./components/SpeakingView'));
const RoleplayView = React.lazy(() => import('./components/RoleplayView'));
const ShogiGameView = React.lazy(() => import('./components/shogi/ShogiGameView'));
const ShibaAvatar = React.lazy(() => import('./components/ShibaAvatar'));
const AiVocabView = React.lazy(() => import('./components/AiVocabView'));
const SpeedVocabTyperView = React.lazy(() => import('./components/typer/TyperView'));
const SchoolDashboardView = React.lazy(() => import('./components/school/SchoolDashboardView'));


import { COURSES } from './coursesData';
const LoadingFallback = () => (
    <div style={{ 
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
      padding: '4rem 2rem', minHeight: '60vh', color: '#fff',
      background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '24px',
      margin: '2rem auto', maxWidth: '800px',
      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
    }}>
        {/* Eagle flapping anim (Task 95) */}
        <div className="eagle-flap-spinner" style={{ fontSize: '3.5rem', marginBottom: '20px', position: 'relative' }}>
          🦅
        </div>
        <span style={{ fontWeight: '800', fontSize: '1.1rem', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--primary)' }}>
          Preparing Eagle Pacing Plan...
        </span>
        <div style={{ marginTop: '15px', display: 'flex', gap: '8px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', animation: 'dotPulse 1.2s infinite alternate' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', animation: 'dotPulse 1.2s infinite alternate 0.4s' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', animation: 'dotPulse 1.2s infinite alternate 0.8s' }} />
        </div>
        <style>{`
          @keyframes eagleFlap {
            0% { transform: translateY(0) scaleY(1); }
            50% { transform: translateY(-15px) scaleY(0.7) scaleX(1.15); }
            100% { transform: translateY(0) scaleY(1); }
          }
          .eagle-flap-spinner {
            animation: eagleFlap 1.2s infinite ease-in-out;
          }
          @keyframes dotPulse {
            0% { opacity: 0.3; transform: scale(0.8); }
            100% { opacity: 1; transform: scale(1.2); }
          }
        `}</style>
    </div>
);

const AnimatedRoutes = () => {
    const location = useLocation();
    const { course } = useContext(AppContext);

    // Check if coming from dashboard start weakness training
    const forceReview = location.state?.forceReview || false;

    return (
        <Suspense fallback={<LoadingFallback />}>
            <AnimatePresence mode="wait">
                <Routes location={location} key={location.key}>
                    <Route path="/app" element={course === 'roleplay' ? <DashboardView key={location.key} /> : <QuizView key={location.key} />} />
                    <Route path="/app/memory" element={<MemoryView />} />
                    <Route path="/app/exam" element={<ExamView courses={COURSES} />} />
                    <Route path="/app/dashboard" element={<DashboardView />} />
                    <Route path="/app/listening" element={<ListeningView />} />
                    <Route path="/app/kanji-reading" element={<KanjiReadingView />} />
                    <Route path="/app/admin" element={<AdminView />} />
                    <Route path="/app/speaking" element={<SpeakingView />} />
                    <Route path="/app/roleplay" element={<RoleplayHubView />} />
                    <Route path="/app/roleplay/:scenarioId" element={<RoleplayView />} />
                    <Route path="/app/shogi" element={<ShogiGameView />} />
                    <Route path="/app/ai-vocab" element={<AiVocabView />} />
                    <Route path="/app/typer" element={<SpeedVocabTyperView />} />
                    <Route path="/app/school" element={<SchoolDashboardView onBack={() => window.history.back()} />} />
                    <Route path="/app/eiken4-simulator" element={<Eiken4SimulatorView />} />
                </Routes>
            </AnimatePresence>
        </Suspense>
    );
};

class GlobalErrorBoundary extends React.Component {
    constructor(props) { super(props); this.state = { hasError: false, error: null, info: null }; }
    static getDerivedStateFromError(error) { return { hasError: true, error }; }
    componentDidCatch(error, info) {
        this.setState({ info });
        console.error('GlobalErrorBoundary caught:', error, info);

        // Auto-reload on deployment chunk mismatch
        const isChunkLoadError = error?.name === 'ChunkLoadError' || error?.message?.includes('Loading chunk');
        if (isChunkLoadError) {
            const isReloaded = sessionStorage.getItem('chunk_error_reloaded');
            if (!isReloaded) {
                sessionStorage.setItem('chunk_error_reloaded', 'true');

                // Unregister service workers and clear caches before reloading
                if ('serviceWorker' in navigator) {
                    navigator.serviceWorker.getRegistrations().then(registrations => {
                        for (let reg of registrations) reg.unregister();
                    });
                }
                if ('caches' in window) {
                    caches.keys().then(names => {
                        for (let name of names) caches.delete(name);
                    });
                }

                // Short delay to allow SW unregistration to process
                setTimeout(() => window.location.reload(true), 500);
            }
        }
    }
    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    padding: '40px 20px',
                    color: '#33ff33',
                    background: '#0a0a0f',
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: '"Courier New", Courier, monospace',
                    position: 'relative',
                    overflow: 'hidden',
                    boxSizing: 'border-box'
                }}>
                    {/* Retro Scanline Overlay */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%)',
                        backgroundSize: '100% 4px',
                        pointerEvents: 'none', zIndex: 10
                    }} />

                    {/* Neon CRT Terminal Box */}
                    <div style={{
                        maxWidth: '680px', width: '100%',
                        background: '#0d0d16',
                        border: '3px solid #33ff33',
                        boxShadow: '0 0 30px rgba(51, 255, 51, 0.2), inset 0 0 15px rgba(51, 255, 51, 0.1)',
                        padding: '40px 30px',
                        borderRadius: '16px',
                        textAlign: 'center',
                        position: 'relative',
                        zIndex: 5
                    }}>
                        <div style={{ fontSize: '3.5rem', marginBottom: '20px', animation: 'retroWobble 1.5s infinite' }}>👾</div>
                        <h2 style={{
                            color: '#ff3333',
                            fontSize: '2rem',
                            fontWeight: '900',
                            margin: '0 0 15px 0',
                            textShadow: '0 0 12px rgba(255, 51, 51, 0.65)',
                            textTransform: 'uppercase',
                            letterSpacing: '2px'
                        }}>
                            CRITICAL BUG ENCOUNTERED
                        </h2>
                        
                        <p style={{
                            fontSize: '1rem',
                            color: '#8cff8c',
                            lineHeight: '1.6',
                            marginBottom: '30px',
                            fontWeight: '800'
                        }}>
                            A wild system error has appeared in the wild! 
                            <br />
                            Emergency backup protocols are standing by.
                            <br />
                            <span style={{ color: '#ffb300', textShadow: '0 0 8px rgba(255, 179, 0, 0.4)' }}>
                                🛡️ Don't worry! Your hard-earned study streaks are safe!
                            </span>
                        </p>

                        <div style={{
                            textAlign: 'left',
                            background: '#050508',
                            border: '1.5px solid rgba(51, 255, 51, 0.3)',
                            padding: '20px',
                            borderRadius: '10px',
                            marginBottom: '35px',
                            maxHeight: '180px',
                            overflowY: 'auto',
                            fontFamily: 'monospace',
                            fontSize: '0.82rem',
                            color: '#33ff33',
                            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.8)'
                        }}>
                            <span style={{ color: '#ff3333' }}>[ERROR]</span> {this.state.error?.message}
                            <br />
                            <br />
                            <span style={{ color: '#888' }}>[STACK]</span> {this.state.error?.stack}
                        </div>

                        <button 
                            onClick={() => { 
                                sessionStorage.removeItem('chunk_error_reloaded'); 
                                if ('serviceWorker' in navigator) { 
                                    navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister())); 
                                } 
                                if ('caches' in window) { 
                                    caches.keys().then(names => names.forEach(n => caches.delete(n))); 
                                } 
                                setTimeout(() => window.location.reload(true), 500); 
                            }} 
                            style={{
                                background: 'linear-gradient(135deg, #33ff33 0%, #1db81d 100%)',
                                color: '#07070b',
                                border: 'none',
                                padding: '16px 36px',
                                borderRadius: '12px',
                                fontSize: '1.15rem',
                                fontWeight: '950',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                boxShadow: '0 0 20px rgba(51, 255, 51, 0.4)',
                                fontFamily: '"Courier New", Courier, monospace',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}
                            className="retro-btn-hover"
                        >
                            🎮 RETRY MISSION (RELOAD)
                        </button>
                    </div>

                    <style>{`
                        @keyframes retroWobble {
                            0%, 100% { transform: scale(1) rotate(0deg); }
                            50% { transform: scale(1.12) rotate(4deg); }
                        }
                        .retro-btn-hover:hover {
                            transform: translateY(-2px) scale(1.03) !important;
                            box-shadow: 0 0 30px rgba(51, 255, 51, 0.75) !important;
                        }
                        .retro-btn-hover:active {
                            transform: translateY(0) scale(1) !important;
                        }
                    `}</style>
                </div>
            );
        }
        return this.props.children;
    }
}

const MainApp = () => {
    const { user, isApproved, isAdmin, course, currentStudyStreak, dailyXp, uiLang, equippedCompanion } = useContext(AppContext);

    if (!user) return <AuthView />;

    return (
        <GlobalErrorBoundary>
            <div style={{ padding: '20px', backgroundColor: 'var(--bg-color)', minHeight: '100vh', textAlign: 'center', transition: 'background-color 0.3s' }}>

                <Navigation />

                <main className="main-content" style={{ display: 'flex', justifyContent: 'center' }}>
                    <AnimatedRoutes />
                </main>



                <DailyBonusModal />
                <WelcomeTutorial />
                <HarukaCutIn />
                <HarukaPresentModal />
                <HarukaWelcomeModal />

                {/* Global Mascot Companion widget (第2弾・完全分離設計) */}
                {(course === 'jlpt_n5' || course === 'n5' || equippedCompanion === 'haruka') && (
                    <LiveMascotCompanion 
                        currentStudyStreak={currentStudyStreak} 
                        dailyXp={dailyXp} 
                        uiLang={uiLang} 
                    />
                )}

            </div>
        </GlobalErrorBoundary>
    );
};

export default function App() {
    const [deferredPrompt, setDeferredPrompt] = React.useState(null);
    const [showInstallBanner, setShowInstallBanner] = React.useState(false);

    // Capture referral and SEO parameters from URL
    React.useEffect(() => {
        // Task 193: Multi-layered localStorage schema validator & automatic hot recovery
        try {
            console.log('[System Validation] Initiating localStorage integrity verification...');
            const crucialKeys = [
                { key: 'masteredWords', type: 'array', default: [] },
                { key: 'completed_kana', type: 'array', default: [] },
                { key: 'user_streak', type: 'number', default: 0 },
                { key: 'eagle_coins', type: 'number', default: 0 },
                { key: 'avatarId', type: 'string', default: 'baby_eagle' }
            ];

            crucialKeys.forEach(({ key, type, defaultVal }) => {
                const storedVal = localStorage.getItem(key);
                if (storedVal !== null) {
                    let isCorrupt = false;
                    
                    if (type === 'array' || type === 'object') {
                        try {
                            const parsed = JSON.parse(storedVal);
                            if (type === 'array' && !Array.isArray(parsed)) {
                                isCorrupt = true;
                            } else if (type === 'object' && (typeof parsed !== 'object' || parsed === null)) {
                                isCorrupt = true;
                            }
                        } catch (e) {
                            isCorrupt = true;
                        }
                    } else if (type === 'number') {
                        if (isNaN(Number(storedVal))) {
                            isCorrupt = true;
                        }
                    }

                    if (isCorrupt) {
                        console.warn(`[System Repair] Detected corrupt localStorage schema for key: "${key}". Executing hot recovery...`);
                        localStorage.setItem(key, type === 'string' ? defaultVal : JSON.stringify(defaultVal || 0));
                    }
                }
            });
            console.log('[System Validation] localStorage integrity verification completed successfully.');
        } catch (err) {
            console.error('[System Validation Error] Failed to complete schema checks:', err);
        }

        const params = new URLSearchParams(window.location.search);
        
        // 1. Referral code
        const ref = params.get('ref');
        if (ref && ref.length > 5) {
            localStorage.setItem('eagle_ref', ref);
        }
        
        // 2. SEO vocabulary auto-import parameters
        const vocabRef = params.get('vocab_ref');
        const refLevel = params.get('ref_level');
        const refType = params.get('ref_type');
        
        if (vocabRef) {
            localStorage.setItem('eagle_vocab_ref', vocabRef);
            if (refLevel) localStorage.setItem('eagle_ref_level', refLevel);
            if (refType) localStorage.setItem('eagle_ref_type', refType);
            console.log(`[SEO Import] Cached word: ${vocabRef} (${refLevel}, ${refType})`);
        }
        
        // Clean URL without reload if parameters existed
        if ((ref && ref.length > 5) || vocabRef) {
            window.history.replaceState({}, '', window.location.pathname);
        }
    }, []);

    React.useEffect(() => {
        const handler = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
            // Show banner after 30s of engagement (not immediately)
            setTimeout(() => {
                if (!localStorage.getItem('pwa-dismissed')) {
                    setShowInstallBanner(true);
                }
            }, 30000);
        };
        window.addEventListener('beforeinstallprompt', handler);
        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    const handleInstall = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log('[PWA] Install outcome:', outcome);
        setDeferredPrompt(null);
        setShowInstallBanner(false);
    };

    const dismissBanner = () => {
        setShowInstallBanner(false);
        localStorage.setItem('pwa-dismissed', 'true');
    };

    return (
        <AppProvider>
            <SmileyProvider>
                <Router>
                    <Suspense fallback={<LoadingFallback />}>
                        <Routes>
                            <Route path="/" element={<LandingPageView />} />
                            <Route path="/guide" element={<Navigate to="/guide/jlpt" replace />} />
                            <Route path="/about" element={<LegalPageView />} />
                            <Route path="/terms" element={<LegalPageView />} />
                            <Route path="/privacy" element={<LegalPageView />} />
                            <Route path="/contact" element={<LegalPageView />} />
                            <Route path="/guide/jlpt" element={<GuidePageView />} />
                            <Route path="/guide/jlpt-n3-grammar" element={<JlptN3GrammarGuide />} />
                            <Route path="/guide/toeic" element={<GuidePageView />} />
                            <Route path="/guide/kana" element={<GuidePageView />} />
                            <Route path="/guide/kana-en" element={<GuidePageView />} />
                            <Route path="/guide/kana-hiragana" element={<KanaCharGuidePage />} />
                            <Route path="/guide/kana-hiragana-en" element={<KanaCharGuidePage />} />
                            <Route path="/guide/kana-katakana" element={<KanaCharGuidePage />} />
                            <Route path="/guide/kana-katakana-en" element={<KanaCharGuidePage />} />
                            <Route path="/guide/jlpt-en" element={<GuidePageView />} />
                            <Route path="/guide/toeic-en" element={<GuidePageView />} />
                            <Route path="/guide/eiken" element={<GuidePageView />} />
                            <Route path="/guide/eiken-en" element={<GuidePageView />} />
                            <Route path="/guide/toeic-part1" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part1-en" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part2" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part2-en" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part3" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part3-en" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part4" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part4-en" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part5" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part5-en" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part6" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part6-en" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part7" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/toeic-part7-en" element={<ToeicPartGuidePage />} />
                            <Route path="/guide/eiken-grade5-vocab" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade5-vocab-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade5-grammar" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade5-grammar-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade5-listening" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade5-listening-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade4-vocab" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade4-vocab-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade4-grammar" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade4-grammar-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade4-listening" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade4-listening-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade3-vocab" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade3-vocab-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade3-grammar" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade3-grammar-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade3-reading" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade3-reading-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade3-listening" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade3-listening-en" element={<EikenGuidePage />} />

                            {/* Eiken Grade Pre-2 (準2級) */}
                            <Route path="/guide/eiken-gradepre2-vocab" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre2-vocab-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre2-grammar" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre2-grammar-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre2-reading" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre2-reading-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre2-listening" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre2-listening-en" element={<EikenGuidePage />} />

                            {/* Eiken Grade 2 (2級) */}
                            <Route path="/guide/eiken-grade2-vocab" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-vocab-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-grammar" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-grammar-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-reading" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-reading-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-writing" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-writing-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-listening" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade2-listening-en" element={<EikenGuidePage />} />

                            {/* Eiken Grade Pre-1 */}
                            <Route path="/guide/eiken-gradepre1-vocab" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre1-vocab-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre1-grammar" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre1-grammar-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre1-reading" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre1-reading-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre1-listening" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-gradepre1-listening-en" element={<EikenGuidePage />} />

                            {/* Eiken Grade 1 */}
                            <Route path="/guide/eiken-grade1-vocab" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade1-vocab-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade1-grammar" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade1-grammar-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade1-reading" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade1-reading-en" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade1-listening" element={<EikenGuidePage />} />
                            <Route path="/guide/eiken-grade1-listening-en" element={<EikenGuidePage />} />


                            <Route path="/guide/jlpt-n5-particles" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-particles-en" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-conjugation" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-conjugation-en" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-listening" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-listening-en" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-grammar" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-grammar-en" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-kanji" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-kanji-en" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-vocab" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-vocab-en" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-reading" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-reading-en" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-numbers" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n5-numbers-en" element={<N5GuidePage />} />
                            <Route path="/guide/jlpt-n4-grammar" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-grammar-en" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-keigo" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-keigo-en" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-listening" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-listening-en" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-kanji" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-kanji-en" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-vocab" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-vocab-en" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-reading" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n4-reading-en" element={<N4GuidePage />} />
                            <Route path="/guide/jlpt-n3-grammar" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-grammar-en" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-reading" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-reading-en" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-listening" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-listening-en" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-kanji" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-kanji-en" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-vocab" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n3-vocab-en" element={<N3GuidePage />} />
                            <Route path="/guide/jlpt-n2-grammar" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-grammar-en" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-reading" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-reading-en" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-listening" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-listening-en" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-kanji" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-kanji-en" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-vocab" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n2-vocab-en" element={<N2GuidePage />} />
                            <Route path="/guide/jlpt-n1-grammar" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-grammar-en" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-reading" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-reading-en" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-listening" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-listening-en" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-kanji" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-kanji-en" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-vocab" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-n1-vocab-en" element={<N1GuidePage />} />
                            <Route path="/guide/jlpt-star-questions" element={<JlptStarQuestionsGuide />} />
                            <Route path="/guide/jlpt-star-questions-en" element={<JlptStarQuestionsGuide />} />
                            <Route path="/guide/jlpt-text-grammar" element={<JlptTextGrammarGuide />} />
                            <Route path="/guide/jlpt-text-grammar-en" element={<JlptTextGrammarGuide />} />
                            <Route path="/guide/jlpt-time-calculator" element={<JlptTimeCalculator />} />
                            <Route path="/guide/jlpt-time-calculator-en" element={<JlptTimeCalculator />} />
                            <Route path="/guide/toeic-time-calculator" element={<ToeicTimeCalculator />} />
                            <Route path="/guide/toeic-time-calculator-en" element={<ToeicTimeCalculator />} />
                            <Route path="/guide/jlpt-exam-tips" element={<JlptExamTipsGuide />} />
                            <Route path="/guide/jlpt-exam-tips-en" element={<JlptExamTipsGuide />} />
                            <Route path="/guide/toeic-exam-tips" element={<ToeicExamTipsGuide />} />
                            <Route path="/guide/toeic-exam-tips-en" element={<ToeicExamTipsGuide />} />
                            <Route path="/guide/jlpt-score-predictor" element={<JlptScorePredictor />} />
                            <Route path="/guide/jlpt-score-predictor-en" element={<JlptScorePredictor />} />
                            <Route path="/guide/toeic-score-predictor" element={<ToeicScorePredictor />} />
                            <Route path="/guide/toeic-score-predictor-en" element={<ToeicScorePredictor />} />
                            <Route path="/guide/jlpt-pressure-trainer" element={<JlptPressureTrainer />} />
                            <Route path="/guide/jlpt-pressure-trainer-en" element={<JlptPressureTrainer />} />
                            <Route path="/guide/toeic-pressure-trainer" element={<ToeicPressureTrainer />} />
                            <Route path="/guide/toeic-pressure-trainer-en" element={<ToeicPressureTrainer />} />
                            <Route path="/guide/jlpt-study-roadmap" element={<JlptStudyRoadmap />} />
                            <Route path="/guide/jlpt-study-roadmap-en" element={<JlptStudyRoadmap />} />
                            <Route path="/guide/toeic-study-roadmap" element={<ToeicStudyRoadmap />} />
                            <Route path="/guide/toeic-study-roadmap-en" element={<ToeicStudyRoadmap />} />
                            <Route path="/guide/kanji/:level/:kanjiId" element={<KanjiSeoPage />} />
                            <Route path="/guide/jlpt/vocab/:wordId" element={<JlptVocabSeoPage />} />
                            <Route path="/guide/eiken/vocab/:wordId" element={<EikenVocabSeoPage />} />
                            <Route path="/guide/toeic/vocab/:wordId" element={<ToeicVocabSeoPage />} />
                            <Route path="/guide/grammar/:level/:grammarId" element={<GrammarSeoPage />} />
                            <Route path="/guide/quiz/:level/:category/:quizId" element={<QuizSeoPage />} />
                            <Route path="/guide/mock-test/:level/:mockId/:quizId" element={<MockSeoPage />} />
                            <Route path="/guide/hubs/:cat/:level" element={<HubSeoPage />} />
                            <Route path="/guide/special/mindfulness/:catName/:quizId" element={<SpecialSeoPage />} />
                            <Route path="/guide/special/speaking/:sId" element={<SpecialSeoPage />} />
                            <Route path="/*" element={<MainApp />} />
                        </Routes>
                    </Suspense>
                </Router>
            </SmileyProvider>

            {/* PWA Install Banner */}
            {showInstallBanner && (
                <div style={{
                    position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
                    zIndex: 99999, display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '14px 24px', borderRadius: '20px',
                    background: 'rgba(26,26,46,0.95)', backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
                    maxWidth: '420px', width: 'calc(100% - 40px)',
                    animation: 'slideUp 0.4s ease',
                }}>
                    <span style={{ fontSize: '2rem' }}>🦅</span>
                    <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontWeight: '800', fontSize: '0.95rem', color: '#fff' }}>
                            アプリをインストール
                        </p>
                        <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                            ホーム画面から即アクセス
                        </p>
                    </div>
                    <button onClick={handleInstall} style={{
                        background: 'linear-gradient(135deg, #0070f3, #00a6df)',
                        color: '#fff', border: 'none', padding: '8px 18px',
                        borderRadius: '12px', fontWeight: '800', fontSize: '0.85rem',
                        cursor: 'pointer', whiteSpace: 'nowrap',
                    }}>
                        追加
                    </button>
                    <button onClick={dismissBanner} style={{
                        background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)',
                        cursor: 'pointer', fontSize: '1.2rem', padding: '0 4px',
                    }}>
                        ✕
                    </button>
                </div>
            )}
            <style>{`@keyframes slideUp { from { opacity: 0; transform: translateX(-50%) translateY(30px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }`}</style>
        </AppProvider>
    );
}