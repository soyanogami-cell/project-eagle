import React, { useState, useEffect } from 'react';
import { Shogi } from 'shogi.js';
import { motion } from 'framer-motion';
import ShogiBoard, { PIECE_MAP } from './ShogiBoard';
import { useGemini } from '../../hooks/useGemini';

const ShogiGameView = () => {
    const { generateShogiMove } = useGemini();
    const [shogi, setShogi] = useState(null);
    const [selectedSquare, setSelectedSquare] = useState(null);
    const [turnCount, setTurnCount] = useState(0);
    const [aiThinking, setAiThinking] = useState(false);
    const [aiMessage, setAiMessage] = useState("フフフ…かかってきなさい！");
    const [gameOver, setGameOver] = useState(false);

    // AI Character Config
    const AI_NAME = "Eagle 級長 (Flash-Lite)";

    useEffect(() => {
        const game = new Shogi();
        game.initialize();
        setShogi(game);
        setTurnCount(1);
    }, []);

    const CapturedHand = ({ color }) => {
        if (!shogi) return null;
        const hand = shogi.getHandsSummary(color);
        const pieces = Object.entries(hand).filter(([_, count]) => count > 0);
        
        return (
            <div style={{ background: 'var(--panel-bg)', border: '2px solid var(--card-border)', padding: '10px 15px', borderRadius: '15px', minHeight: '60px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontWeight: 'bold', fontSize: '0.9em', color: 'var(--text-muted)' }}>{color === 0 ? 'あなた' : '相手'}の持ち駒:</span>
                {pieces.length === 0 && <span style={{ opacity: 0.5 }}>なし</span>}
                {pieces.map(([kind, count]) => {
                    const isSelected = selectedSquare?.type === 'hand' && selectedSquare.piece === kind && selectedSquare.color === color;
                    return (
                        <div 
                            key={kind} 
                            onClick={() => {
                                if (color === shogi.turn && color === 0) { // Only player can click their hand
                                    if (isSelected) setSelectedSquare(null);
                                    else setSelectedSquare({ type: 'hand', piece: kind, color });
                                }
                            }}
                            style={{ 
                                background: isSelected ? 'rgba(255, 215, 0, 0.4)' : '#ffe4a1', 
                                border: isSelected ? '2px solid #f39c12' : '1px solid #7d4d20',
                                padding: '5px 10px', borderRadius: '8px', cursor: color === 0 ? 'pointer' : 'default',
                                display: 'flex', gap: '5px', alignItems: 'center',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.2)', color: '#000', fontWeight: 'bold'
                            }}
                        >
                            <span>{PIECE_MAP[kind]}</span>
                            {count > 1 && <span style={{ fontSize: '0.8em', background: 'rgba(0,0,0,0.1)', padding: '2px 5px', borderRadius: '4px' }}>x{count}</span>}
                        </div>
                    );
                })}
            </div>
        );
    };

    const handlePlayerMove = (moveData) => {
        if (gameOver) return;
        if (shogi.turn !== 0) return; // Not player's turn (Sente=0)

        try {
            // shogi.js move object: {from: {x,y}, to: {x,y}, promote: boolean} or {to: {x,y}, color, kind}
            let moveObj;
            if (moveData.from) {
                // Moving piece on board
                const piece = shogi.get(moveData.from.x, moveData.from.y);
                let promote = false;
                
                // Very simple auto-promote check: if moving into or out of enemy camp (ranks 1, 2, 3) 
                // and piece is promotable. In real app, we need a "Promote?" dialog.
                if (['FU','KY','KE','GI','KA','HI'].includes(piece.kind)) {
                    if (moveData.to.y <= 3 || moveData.from.y <= 3) {
                        const confirmPromote = window.confirm("成りますか？ (Promote?)");
                        promote = confirmPromote;
                    }
                }
                
                moveObj = { from: moveData.from, to: moveData.to, promote };
            } else {
                // Dropping from hand
                moveObj = { to: moveData.to, color: 0, kind: moveData.piece };
            }

            // Perform move
            shogi.move(moveObj.from?.x, moveObj.from?.y, moveObj.to.x, moveObj.to.y, moveObj.promote);
            // Wait, shogi.js move API is actually: `shogi.move(fromX, fromY, toX, toY, promote)` for board moves
            // For dropping: `shogi.drop(toX, toY, kind, color)`
            // Wait, let's look at shogi.js documentation. 
            // It might be `shogi.push()` or `shogi.move(fromX, ...)`
        } catch (error) {
            console.error("Illegal move:", error);
            // Visual error shake could go here
            return;
        }

        setSelectedSquare(null);
        setTurnCount(c => c + 1);

        // Simple Random AI as placeholder before Gemini integration
        setAiMessage("うむ…考えさせられる手ですね。");
        setAiThinking(true);
        setTimeout(() => triggerAI(), 1500);
    };

    // Correcting the shogi.js API method calls (Safe Wrapper)
    const executeMove = (moveData) => {
        try {
            if (moveData.from) {
                // Determine if promotion is required or optional
                const p = shogi.get(moveData.from.x, moveData.from.y);
                let promote = false;
                if (['FU','KY','KE','GI','KA','HI'].includes(p.kind)) {
                    // Sente area check
                    if (shogi.turn === 0 && (moveData.to.y <= 3 || moveData.from.y <= 3)) {
                        promote = window.confirm("成りますか？");
                    } else if (shogi.turn === 1 && (moveData.to.y >= 7 || moveData.from.y >= 7)) {
                        promote = true; // Simple AI auto promote
                    }
                }
                shogi.move(moveData.from.x, moveData.from.y, moveData.to.x, moveData.to.y, promote);
            } else {
                shogi.drop(moveData.to.x, moveData.to.y, moveData.piece, shogi.turn);
            }
            return true;
        } catch (e) {
            console.error(e);
            return false;
        }
    };

    const handleBoardClick = (moveData) => {
        if (gameOver || shogi.turn !== 0 || aiThinking) {
            setSelectedSquare(null);
            return;
        }

        const success = executeMove(moveData);
        if (success) {
            setSelectedSquare(null);
            setTurnCount(c => c + 1);
            setAiThinking(true);
            setAiMessage("何！？その手があったか…（計算中）");
            setTimeout(triggerAI, 1500);
        } else {
            // Illegal move selected, clear
            setSelectedSquare(null);
        }
    };

    const triggerAI = async () => {
        if (gameOver) return;

        // Generate legal moves is complex in basic shogi.js, so we will ask Gemini to simply provide a valid SFEN move notation (like 7g7f or P*5e)
        // and if it fails, we will gracefully handle it.
        const sfen = shogi.toSFENString();
        // Since generating all legal moves completely requires a full move generator (not always exposed simply in shogi.js), 
        // we prompt the AI with just the SFEN and basic instructions to return a standard move format.
        const promptLegalMoves = ["(AI: SFENの盤面から合法手を推測してください / Ensure your move is legal based on standard Shogi rules)"];
        
        const response = await generateShogiMove(sfen, promptLegalMoves, AI_NAME);
        
        setAiThinking(false);
        
        if (response.error) {
            setAiMessage("通信エラーが発生したようですね。もう一度お試しください。");
            return;
        }

        setAiMessage(response.dialogue || "私のターンですね。");
        
        // Parse move (e.g. 7g7f, P*5e)
        const moveStr = response.chosen_move;
        let success = false;
        try {
            // Very rudimentary parse for shogi.js move object (e.g. 7g7f)
            if (moveStr && moveStr.length >= 4 && !moveStr.includes('*')) {
                const fromX = parseInt(moveStr[0]);
                const fromY = moveStr.charCodeAt(1) - 96; // 'a' -> 1
                const toX = parseInt(moveStr[2]);
                const toY = moveStr.charCodeAt(3) - 96;
                const promote = moveStr.endsWith('+');
                shogi.move(fromX, fromY, toX, toY, promote);
                success = true;
            } else if (moveStr && moveStr.includes('*')) {
                // Drop piece e.g. P*5e
                const kind = moveStr[0] === 'P' ? 'FU' : moveStr[0] === 'L' ? 'KY' : moveStr[0] === 'N' ? 'KE' : moveStr[0] === 'S' ? 'GI' : moveStr[0] === 'G' ? 'KI' : moveStr[0] === 'B' ? 'KA' : moveStr[0] === 'R' ? 'HI' : '';
                const toX = parseInt(moveStr[2]);
                const toY = moveStr.charCodeAt(3) - 96;
                if (kind) {
                    shogi.drop(toX, toY, kind, 1); // AI is gote (1)
                    success = true;
                }
            }
        } catch (e) {
            console.error("AI returned illegal move or parse failed", moveStr, e);
        }

        if (success) {
            setTurnCount(c => c + 1);
        } else {
            setAiMessage("おっと、手を滑らせたようです（AIが反則手を返しました）。");
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ width: '100%', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2em', marginBottom: '20px' }}>☗ レベル1: {AI_NAME}</h2>
            
            {/* AI Avatar & Speech Bubble */}
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center', marginBottom: '30px' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#e0eafc', border: '4px solid #3498db', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3em' }}>
                    🦅
                </div>
                <div className="speech-bubble" style={{ background: 'var(--panel-bg)', padding: '15px 25px', borderRadius: '20px', border: '2px solid var(--card-border)', maxWidth: '300px', textAlign: 'left', position: 'relative' }}>
                    {aiThinking && <span style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#e74c3c', color: '#fff', fontSize: '0.7em', padding: '2px 8px', borderRadius: '10px' }}>Thinking...</span>}
                    <div style={{ fontWeight: 'bold', fontSize: '1.1em', minHeight: '50px', display: 'flex', alignItems: 'center' }}>
                        {aiMessage}
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
                <CapturedHand color={1} />
                
                <div style={{ position: 'relative' }}>
                    <ShogiBoard shogi={shogi} selectedSquare={selectedSquare} setSelectedSquare={setSelectedSquare} onMove={handleBoardClick} />
                    
                    {gameOver && (
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px' }}>
                            <div style={{ fontSize: '4em', color: '#f1c40f', fontWeight: '900', textShadow: '0 0 20px rgba(255,215,0,0.5)' }}>詰み！</div>
                        </div>
                    )}
                </div>

                <CapturedHand color={0} />
            </div>

            {/* Debug/Temp Controls */}
            <div style={{ marginTop: '30px', opacity: 0.5 }}>
                SFEN: {shogi ? shogi.toSFENString() : ''}
            </div>

        </motion.div>
    );
};

export default ShogiGameView;
