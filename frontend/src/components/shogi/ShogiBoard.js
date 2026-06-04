import React from 'react';
import { motion } from 'framer-motion';

// Basic mapping from shogi.js piece kinds to Japanese Kanji
export const PIECE_MAP = {
    'FU': '歩', 'KY': '香', 'KE': '桂', 'GI': '銀',
    'KI': '金', 'KA': '角', 'HI': '飛', 'OU': '玉',
    'TO': 'と', 'NY': '杏', 'NK': '圭', 'NG': '全',
    'UM': '馬', 'RY': '竜'
};

const ShogiBoard = ({ shogi, onMove, selectedSquare, setSelectedSquare }) => {
    if (!shogi) return null;

    const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const cols = [9, 8, 7, 6, 5, 4, 3, 2, 1]; // Right to left

    const handleSquareClick = (col, row) => {
        if (!selectedSquare) {
            // Select piece if it belongs to the current turn's player (0 = Black/Sente, 1 = White/Gote)
            const piece = shogi.get(col, row);
            if (piece && piece.color === shogi.turn) {
                setSelectedSquare({ type: 'board', col, row, piece });
            }
        } else {
            // If clicking the same square, deselect
            if (selectedSquare.type === 'board' && selectedSquare.col === col && selectedSquare.row === row) {
                setSelectedSquare(null);
                return;
            }

            // Attempt move
            const moveData = {
                from: selectedSquare.type === 'board' ? { x: selectedSquare.col, y: selectedSquare.row } : undefined,
                to: { x: col, y: row },
                piece: selectedSquare.type === 'hand' ? selectedSquare.piece : undefined,
            };

            // Basic legality check (we can rely on shogi.js to throw or return false if we actually attempt move)
            onMove(moveData);
        }
    };

    return (
        <div style={{ display: 'inline-flex', flexDirection: 'column', background: '#e4a559', padding: '10px', borderRadius: '5px', border: '5px solid #8b5a2b', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9, 45px)', gridTemplateRows: 'repeat(9, 45px)' }}>
                {rows.map((row) => (
                    cols.map((col) => {
                        const piece = shogi.get(col, row);
                        const isSelected = selectedSquare?.type === 'board' && selectedSquare.col === col && selectedSquare.row === row;
                        
                        return (
                            <div 
                                key={`${col}-${row}`}
                                onClick={() => handleSquareClick(col, row)}
                                style={{
                                    width: '45px', height: '45px',
                                    border: '1px solid #7d4d20',
                                    background: isSelected ? 'rgba(255, 255, 0, 0.4)' : 'transparent',
                                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                                    cursor: 'pointer', position: 'relative'
                                }}
                            >
                                {piece && (
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                        style={{
                                            fontSize: '1.4em',
                                            fontWeight: 'bold',
                                            color: piece.color === 0 ? '#000' : '#000', // Sente=0, Gote=1
                                            transform: piece.color === 1 ? 'rotate(180deg)' : 'none',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <div style={{
                                            background: '#ffe4a1', width: '38px', height: '42px',
                                            clipPath: 'polygon(50% 0%, 100% 20%, 90% 100%, 10% 100%, 0% 20%)',
                                            display: 'flex', justifyContent: 'center', alignItems: 'center',
                                            boxShadow: 'inset 0 -2px 5px rgba(0,0,0,0.2), 0 2px 2px rgba(0,0,0,0.4)',
                                            color: ['TO', 'NY', 'NK', 'NG', 'UM', 'RY'].includes(piece.kind) ? '#c0392b' : '#000'
                                        }}>
                                            <span style={{ transform: 'translateY(2px)' }}>
                                                {PIECE_MAP[piece.kind] || piece.kind}
                                            </span>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        );
                    })
                ))}
            </div>
        </div>
    );
};

export default ShogiBoard;
