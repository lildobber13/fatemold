import { useState } from "react";
import html2canvas from "html2canvas";
import { Download, Check } from "lucide-react";

interface ShareButtonProps {
  targetRef: React.RefObject<HTMLDivElement | null>;
  characterName: string;
  gameName: string;
  className?: string;
}

export const ShareButton = ({ targetRef, characterName, gameName, className }: ShareButtonProps) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const captureImage = async (): Promise<Blob | null> => {
    if (!targetRef.current) return null;
    
    try {
      // Phone-sized resolution (1080x1920 aspect, scaled for quality)
      const canvas = await html2canvas(targetRef.current, {
        backgroundColor: '#1a0f0a',
        scale: 3, // Higher scale for phone resolution
        logging: false,
        useCORS: true,
        width: 360,
        height: 640,
      });
      
      return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
      });
    } catch (error) {
      console.error('Failed to capture image:', error);
      return null;
    }
  };

  const handleSaveImage = async () => {
    setIsCapturing(true);
    
    const blob = await captureImage();
    if (blob) {
      const fileName = `${characterName.toLowerCase().replace(/\s+/g, '-')}-fatemold.png`;
      const file = new File([blob], fileName, { type: 'image/png' });
      
      // Try Web Share API first (saves to Photos on mobile)
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
          });
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 2000);
          setIsCapturing(false);
          return;
        } catch (error) {
          // User cancelled or share failed, fall back to download
          if ((error as Error).name === 'AbortError') {
            setIsCapturing(false);
            return;
          }
        }
      }
      
      // Fallback: Download to Downloads folder
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }
    
    setIsCapturing(false);
  };

  return (
    <div className={`flex gap-2 justify-center ${className}`}>
      <button
        onClick={handleSaveImage}
        disabled={isCapturing}
        className="flex items-center gap-2 px-4 py-2 bg-fire-dark/30 hover:bg-fire-dark/50 
                   border border-fire-medium/30 text-fire-medium hover:text-fire-bright
                   transition-all duration-200 text-[10px] uppercase tracking-wider
                   disabled:opacity-50 disabled:cursor-not-allowed"
        title="Save to Photos"
      >
        {isCapturing ? (
          <div className="w-3 h-3 border border-fire-medium border-t-transparent rounded-full animate-spin" />
        ) : showSuccess ? (
          <Check className="w-3 h-3 text-fire-bright" />
        ) : (
          <Download className="w-3 h-3" />
        )}
        <span>Save Image</span>
      </button>
    </div>
  );
};
