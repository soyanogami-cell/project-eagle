import { useState, useRef, useCallback } from 'react';

export const useAudioRecorder = () => {
    const [isRecording, setIsRecording] = useState(false);
    const [audioBlob, setAudioBlob] = useState(null);
    const [transcript, setTranscript] = useState('');
    const [error, setError] = useState(null);
    const mediaRecorderRef = useRef(null);
    const recognitionRef = useRef(null);
    const chunksRef = useRef([]);
    const timeoutRef = useRef(null);

    const clearAudio = useCallback(() => {
        setAudioBlob(null);
        setTranscript('');
    }, []);

    const stopRecording = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
        }
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
        setIsRecording(false);
    }, []);

    const startRecording = useCallback(async (langCode = 'ja-JP') => {
        try {
            setError(null);
            setAudioBlob(null);
            setTranscript('');
            chunksRef.current = [];
            
            // Request microphone access
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            
            // Attempt to create a webm recorder
            const options = MediaRecorder.isTypeSupported('audio/webm') 
                ? { mimeType: 'audio/webm' } 
                : undefined; 
            
            const mediaRecorder = new MediaRecorder(stream, options);
            mediaRecorderRef.current = mediaRecorder;

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: options ? options.mimeType : 'audio/webm' });
                setAudioBlob(blob);
                
                // Stop all tracks to release the microphone gracefully
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();

            // Start browser SpeechRecognition in parallel for local fallback
            const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SR) {
                const recognition = new SR();
                recognition.lang = langCode;
                recognition.interimResults = true;
                recognition.continuous = true;
                
                recognition.onresult = (e) => {
                    const current = Array.from(e.results).map(r => r[0].transcript).join('');
                    setTranscript(current);
                };
                
                recognition.onerror = (err) => {
                    console.warn('SpeechRecognition error:', err);
                };
                
                recognition.onend = () => {
                    console.log('SpeechRecognition ended gracefully');
                };
                
                recognitionRef.current = recognition;
                try {
                    recognition.start();
                } catch (recErr) {
                    console.warn('Failed to start SpeechRecognition:', recErr);
                }
            }

            setIsRecording(true);

            // API Cost Optimization: 60-second max limit
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                console.log("60 seconds reached. Auto-stopping recording.");
                stopRecording();
            }, 60000);

        } catch (err) {
            console.error('Error starting audio recording:', err);
            setError(err.message || 'Microphone access denied or error occurred');
            setIsRecording(false);
        }
    }, [stopRecording]);

    return { startRecording, stopRecording, clearAudio, isRecording, audioBlob, error, transcript };
};

