// FIX: Import `useEffect` from `react` to resolve the "Cannot find name 'useEffect'" error.
import React, { useEffect } from 'react';

interface CameraFeedProps {
    stream: MediaStream | null;
    videoRef: React.RefObject<HTMLVideoElement>;
    error: string | null;
}

const CameraIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 4h3l2-2h6l2 2h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 14c3.31 0 6-2.69 6-6s-2.69-6-6-6-6 2.69-6 6 2.69 6 6 6zm-4-6c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4z" />
    </svg>
);


export const CameraFeed: React.FC<CameraFeedProps> = ({ stream, videoRef, error }) => {
    
    useEffect(() => {
        if (stream && videoRef.current) {
            videoRef.current.srcObject = stream;
        }
    }, [stream, videoRef]);

    return (
        <div className="w-full h-full bg-black rounded-lg shadow-xl border-4 border-gray-700 flex items-center justify-center overflow-hidden">
            {error ? (
                <div className="text-center p-4 text-red-400">
                    <CameraIcon className="w-16 h-16 mx-auto mb-4" />
                    <h3 className="font-bold text-lg mb-2">Camera Error</h3>
                    <p className="text-sm">{error}</p>
                </div>
            ) : stream ? (
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover transform scale-x-[-1]" // Flip horizontally for mirror effect
                />
            ) : (
                <div className="text-center p-4 text-gray-400 animate-pulse">
                     <CameraIcon className="w-16 h-16 mx-auto mb-4" />
                    <p>Starting camera...</p>
                </div>
            )}
        </div>
    );
};