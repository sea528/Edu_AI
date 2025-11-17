import React from 'react';

interface PhotoStripProps {
    photos: (string | null)[];
    currentPhotoIndex: number;
}

const PhotoSlot: React.FC<{ src: string | null, isActive: boolean }> = ({ src, isActive }) => {
    const activeClasses = isActive ? 'border-purple-500 ring-4 ring-purple-500/50' : 'border-gray-600';
    return (
        <div className={`w-32 h-20 md:w-40 md:h-24 bg-gray-800 rounded-md overflow-hidden border-2 transition-all duration-300 ${activeClasses}`}>
            {src ? (
                <img src={src} alt="Captured photo" className="w-full h-full object-cover" />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                    </svg>
                </div>
            )}
        </div>
    );
};

export const PhotoStrip: React.FC<PhotoStripProps> = ({ photos, currentPhotoIndex }) => {
    return (
        <div className="bg-gray-800/50 p-3 rounded-lg shadow-lg flex flex-row md:flex-col gap-3">
            {photos.map((photo, index) => (
                <PhotoSlot key={index} src={photo} isActive={index === currentPhotoIndex} />
            ))}
        </div>
    );
};