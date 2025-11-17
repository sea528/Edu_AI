import React from 'react';

interface ControlsProps {
    onCapture: () => void;
    onReset: () => void;
    onDownload: () => void;
    isCaptureDisabled: boolean;
    isResetDisabled: boolean;
    isDownloadDisabled: boolean;
}

const CameraIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="3.2" />
        <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
    </svg>
);
const ResetIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
    </svg>
);
const DownloadIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
    </svg>
);


export const Controls: React.FC<ControlsProps> = ({
    onCapture,
    onReset,
    onDownload,
    isCaptureDisabled,
    isResetDisabled,
    isDownloadDisabled,
}) => {
    const baseButtonClasses = "w-full flex items-center justify-center gap-2 px-4 py-2 text-base font-semibold rounded-lg shadow-md transition-transform transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900";
    const primaryButtonClasses = "bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500 disabled:bg-purple-900/50 disabled:cursor-not-allowed disabled:hover:bg-purple-900/50 disabled:scale-100 hover:scale-105";
    const secondaryButtonClasses = "bg-gray-600 text-gray-200 hover:bg-gray-700 focus:ring-gray-500 disabled:bg-gray-700/50 disabled:cursor-not-allowed disabled:hover:bg-gray-700/50 disabled:text-gray-500";
    
    const PrimaryButton = () => {
        if (!isDownloadDisabled) {
            return (
                 <button onClick={onDownload} disabled={isDownloadDisabled} className={`${baseButtonClasses} ${primaryButtonClasses}`}>
                    <DownloadIcon className="w-5 h-5" />
                    Download
                </button>
            );
        }
        return (
            <button onClick={onCapture} disabled={isCaptureDisabled} className={`${baseButtonClasses} ${primaryButtonClasses}`}>
                <CameraIcon className="w-5 h-5" />
                Capture
            </button>
        );
    };

    return (
        <div className="w-40 flex flex-col gap-3">
            <PrimaryButton />
            <button onClick={onReset} disabled={isResetDisabled} className={`${baseButtonClasses} ${secondaryButtonClasses}`}>
                <ResetIcon className="w-5 h-5" />
                Start Over
            </button>
        </div>
    );
};