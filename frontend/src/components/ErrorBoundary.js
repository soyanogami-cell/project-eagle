import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  handleBypass = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onBypass) {
      this.props.onBypass();
    }
  }

  render() {
    if (this.state.hasError) {
      const isXrActive = document.documentElement.classList.contains('xr-mode-active');
      return (
        <div style={{ 
          padding: '40px 20px', 
          textAlign: 'center', 
          background: isXrActive ? 'radial-gradient(circle at center, rgba(10, 25, 20, 0.95) 0%, rgba(5, 10, 8, 0.98) 100%)' : 'var(--bg-color)', 
          borderRadius: '20px', 
          margin: '20px', 
          border: isXrActive ? '2px solid #00ffcc' : '2px dashed var(--danger)',
          boxShadow: isXrActive ? '0 0 45px rgba(0, 255, 204, 0.45), inset 0 0 20px rgba(0, 255, 204, 0.2)' : 'none',
          transform: isXrActive ? 'rotateX(6deg) rotateY(-3deg) translateZ(40px) scale(0.98)' : 'none',
          transformStyle: 'preserve-3d',
          perspective: '1000px',
          boxSizing: 'border-box',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          {isXrActive && (
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
              backgroundSize: '100% 4px, 6px 100%',
              pointerEvents: 'none',
              zIndex: 2,
              opacity: 0.85
            }} />
          )}
          <h2 style={{ fontSize: '2em', color: isXrActive ? '#00ffcc' : 'var(--danger)', marginBottom: '15px', textShadow: isXrActive ? '0 0 10px #00ffcc' : 'none' }}>
            ⚠️ {isXrActive ? 'SYSTEM FAILURE: CORRUPT BUFFER DETECTED' : 'この問題の読み込みに失敗しました'}
          </h2>
          <p style={{ color: isXrActive ? '#a2ffd0' : 'var(--text-muted)', marginBottom: '30px', fontSize: '1.2em', textShadow: isXrActive ? '0 0 5px rgba(0, 255, 204, 0.3)' : 'none' }}>
            {isXrActive 
              ? 'Data structure misalignment triggered a fatal UI memory fault. Safety boundaries successfully isolated the crash.'
              : 'データ構造の不整合により、画面の描画にクラッシュが発生しました。（Error Boundary がアプリの強制終了を防ぎました）'
            }
          </p>
          <button 
            onClick={this.handleBypass}
            className="btn-base btn-primary"
            style={{ 
              padding: '15px 30px', 
              fontSize: '1.2em', 
              borderRadius: '30px', 
              boxShadow: isXrActive ? '0 0 25px rgba(0,255,204,0.4)' : 'var(--shadow-md)',
              background: isXrActive ? '#00ffcc' : 'var(--primary)',
              color: isXrActive ? '#0b1311' : '#fff',
              border: 'none',
              fontWeight: '900',
              cursor: 'pointer'
            }}
          >
            ⏭️ {isXrActive ? 'BYPASS FAULT & RESUME' : '次の問題へ進む (Bypass Error)'}
          </button>
          
          <div style={{ 
            marginTop: '20px', 
            fontSize: '0.85em', 
            color: isXrActive ? '#00ffcc' : 'var(--text-muted)', 
            textAlign: 'left', 
            background: isXrActive ? 'rgba(0, 255, 204, 0.05)' : 'rgba(0,0,0,0.05)', 
            border: isXrActive ? '1px solid rgba(0, 255, 204, 0.2)' : 'none',
            padding: '15px', 
            borderRadius: '10px', 
            overflowX: 'auto',
            fontFamily: 'monospace'
          }}>
            <code>{this.state.error && this.state.error.toString()}</code>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
