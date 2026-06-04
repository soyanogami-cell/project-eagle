import React, { useEffect, useRef, useState } from 'react';

export default function VoiceVisualizer({ userBlob, modelUrl }) {
    const canvasRef = useRef(null);
    const [modelData, setModelData] = useState(null);
    const [userData, setUserData] = useState(null);

    const extractEnvelope = async (audioBuffer) => {
        const rawData = audioBuffer.getChannelData(0);
        const samples = 200; // number of points to draw
        const blockSize = Math.floor(rawData.length / samples);
        const filteredData = [];
        for (let i = 0; i < samples; i++) {
            let blockStart = blockSize * i;
            let sum = 0;
            for (let j = 0; j < blockSize; j++) {
                sum = sum + Math.abs(rawData[blockStart + j]);
            }
            filteredData.push(sum / blockSize);
        }
        // Normalize
        const multiplier = Math.pow(Math.max(...filteredData), -1);
        return filteredData.map(n => n * multiplier);
    };

    useEffect(() => {
        let isMounted = true;
        const fetchAndProcess = async () => {
            try {
                const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                
                // Process Model
                const respModel = await fetch(modelUrl);
                const bufModel = await respModel.arrayBuffer();
                const decodedModel = await audioCtx.decodeAudioData(bufModel);
                const envModel = await extractEnvelope(decodedModel);
                if (isMounted) setModelData(envModel);

                // Process User
                if (userBlob) {
                    const bufUser = await userBlob.arrayBuffer();
                    const decodedUser = await audioCtx.decodeAudioData(bufUser);
                    const envUser = await extractEnvelope(decodedUser);
                    if (isMounted) setUserData(envUser);
                }
            } catch (e) {
                console.error("Audio Processing Error:", e);
            }
        };
        fetchAndProcess();
        return () => { isMounted = false; };
    }, [userBlob, modelUrl]);

    useEffect(() => {
        if (!canvasRef.current || !modelData) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        ctx.clearRect(0, 0, width, height);

        // Draw grid
        ctx.strokeStyle = '#ecf0f1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for(let i=1; i<4; i++) {
            ctx.moveTo(0, height * (i/4));
            ctx.lineTo(width, height * (i/4));
        }
        ctx.stroke();

        const drawCurve = (data, color, label, yOffset) => {
            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            // Smooth curve
            ctx.moveTo(0, height);
            
            for (let i = 0; i < data.length; i++) {
                let x = width * (i / data.length);
                let y = height - (data[i] * height * 0.8) - 10; // leave bottom margin
                ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Label background
            ctx.fillStyle = color;
            ctx.fillRect(10, yOffset - 12, 10, 10);
            ctx.fillStyle = 'var(--text-primary, #2c3e50)';
            ctx.font = 'bold 12px sans-serif';
            ctx.fillText(label, 25, yOffset - 2);
        };

        // Draw Model (Blue/Cyan)
        drawCurve(modelData, '#3498db', 'Model (Otehon)', 25);

        // Draw User (Red/Pink)
        if (userData) {
            drawCurve(userData, '#e74c3c', 'You (Recorded)', 45);
        }

    }, [modelData, userData]);

    return (
        <div style={{ background: 'var(--input-bg, #f8f9fa)', borderRadius: '15px', padding: '15px', marginTop: '30px', border: '2px solid var(--card-border, #e0e0e0)' }}>
            <div style={{ fontSize: '1.1em', fontWeight: 'bold', color: 'var(--text-primary, #34495e)', marginBottom: '10px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>〰️</span> Intonation Curve Comparison
            </div>
            <div style={{ fontSize: '0.9em', color: 'var(--text-muted, #7f8c8d)', marginBottom: '15px', textAlign: 'left' }}>
                Compare the rhythm and volume waves of your pronunciation with the native model.
            </div>
            <canvas ref={canvasRef} width={600} height={150} style={{ width: '100%', height: '150px', display: 'block', borderRadius: '10px', background: 'white' }} />
        </div>
    );
}
