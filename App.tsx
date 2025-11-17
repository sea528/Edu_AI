import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CameraFeed } from './components/CameraFeed';
import { PhotoStrip } from './components/PhotoStrip';
import { Controls } from './components/Controls';

const App: React.FC = () => {
    const [photos, setPhotos] = useState<(string | null)[]>(Array(4).fill(null));
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [countdown, setCountdown] = useState<number | null>(null);
    const [isFlashing, setIsFlashing] = useState(false);

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const startCamera = async () => {
            try {
                const mediaStream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        facingMode: 'user',
                        width: { ideal: 1280 },
                        height: { ideal: 720 },
                        aspectRatio: 16 / 9
                    },
                    audio: false,
                });
                setStream(mediaStream);
            } catch (err) {
                console.error("Error accessing camera:", err);
                if (err instanceof Error) {
                    if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                        setError('Camera access was denied. Please allow camera access in your browser settings to use this app.');
                    } else {
                        setError('Could not access the camera. Please ensure it is not in use by another application.');
                    }
                } else {
                     setError('An unknown error occurred while accessing the camera.');
                }
            }
        };

        startCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const capturePhoto = useCallback(() => {
        if (!videoRef.current || !canvasRef.current) return;

        setIsFlashing(true);
        setTimeout(() => setIsFlashing(false), 200);

        const video = videoRef.current;
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;
        
        const videoWidth = video.videoWidth;
        const videoHeight = video.videoHeight;
        canvas.width = videoWidth;
        canvas.height = videoHeight;
        
        // Flip context horizontally to match mirrored video
        context.scale(-1, 1);
        context.translate(-videoWidth, 0);
        context.drawImage(video, 0, 0, videoWidth, videoHeight);
        context.setTransform(1, 0, 0, 1, 0, 0); // Reset transform
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);

        setPhotos(prevPhotos => {
            const newPhotos = [...prevPhotos];
            newPhotos[currentPhotoIndex] = dataUrl;
            return newPhotos;
        });
        setCurrentPhotoIndex(prevIndex => prevIndex + 1);
    }, [currentPhotoIndex]);

    const handleCapture = useCallback(() => {
        if (currentPhotoIndex >= 4 || countdown !== null || !stream) return;

        setCountdown(3);
        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev === null || prev <= 1) {
                    clearInterval(timer);
                    capturePhoto();
                    return null;
                }
                return prev - 1;
            });
        }, 1000);
    }, [currentPhotoIndex, countdown, stream, capturePhoto]);

    const handleReset = () => {
        setPhotos(Array(4).fill(null));
        setCurrentPhotoIndex(0);
    };
    
    const handleDownload = () => {
        const validPhotos = photos.filter((p): p is string => p !== null);
        if (validPhotos.length !== 4) return;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const firstImage = new Image();
        firstImage.onload = () => {
            const imgWidth = firstImage.width;
            const imgHeight = firstImage.height;
            const padding = Math.round(imgWidth * 0.05); // 5% padding
            const totalWidth = imgWidth + padding * 2;
            const totalHeight = (imgHeight * 4) + (padding * 5);
            
            canvas.width = totalWidth;
            canvas.height = totalHeight;

            ctx.fillStyle = '#1a202c'; // Dark gray background
            ctx.fillRect(0, 0, totalWidth, totalHeight);

            let loadedImages = 0;
            validPhotos.forEach((photoDataUrl, index) => {
                const img = new Image();
                img.onload = () => {
                    const y = padding + (imgHeight + padding) * index;
                    ctx.drawImage(img, padding, y, imgWidth, imgHeight);
                    loadedImages++;

                    if (loadedImages === 4) {
                        const finalDataUrl = canvas.toDataURL('image/jpeg', 0.95);
                        const link = document.createElement('a');
                        link.href = finalDataUrl;
                        link.download = 'lifes-four-cuts.jpg';
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    }
                };
                img.src = photoDataUrl;
            });
        };
        firstImage.src = validPhotos[0];
    };

    return (
        <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans antialiased overflow-hidden">
            <header className="w-full max-w-5xl text-center mb-4 md:mb-6">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-purple-400">Life's Four Cuts</h1>
                <p className="text-gray-400 mt-2">Capture four moments, create one memory.</p>
            </header>

            <main className="w-full max-w-5xl flex flex-col md:flex-row items-center md:items-start justify-center gap-6 md:gap-8">
                <div className="relative w-full max-w-2xl aspect-[16/9]">
                    <CameraFeed stream={stream} videoRef={videoRef} error={error} />
                    
                    {countdown !== null && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <span className="text-9xl font-bold text-white drop-shadow-lg animate-ping">{countdown}</span>
                        </div>
                    )}
                    {isFlashing && <div className="absolute inset-0 bg-white opacity-80 animate-[flash_0.2s_ease-out]"></div>}
                     <style>{`
                        @keyframes flash {
                            0% { opacity: 0.8; }
                            100% { opacity: 0; }
                        }
                    `}</style>
                </div>

                <div className="flex flex-col items-center gap-6">
                    <PhotoStrip photos={photos} currentPhotoIndex={currentPhotoIndex} />
                    <Controls 
                        onCapture={handleCapture}
                        onReset={handleReset}
                        onDownload={handleDownload}
                        isCaptureDisabled={currentPhotoIndex >= 4 || !stream}
                        isDownloadDisabled={currentPhotoIndex < 4 || photos.some(p => p === null)}
                        isResetDisabled={currentPhotoIndex === 0}
                    />
                </div>
            </main>
            <footer className="w-full max-w-5xl text-center mt-4 md:mt-6 text-sm text-gray-500">
                <p>Your photos are processed entirely in your browser and are not uploaded anywhere.</p>
            </footer>
            <canvas ref={canvasRef} className="hidden"></canvas>
        </div>
    );
};

export default App;