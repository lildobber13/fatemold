import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import { Share2, Download, Check } from "lucide-react";

interface ShareButtonProps {
  targetRef: React.RefObject<HTMLDivElement>;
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
      const canvas = await html2canvas(targetRef.current, {
        backgroundColor: '#1a0f0a',
        scale: 2,
        logging: false,
        useCORS: true,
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
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${characterName.toLowerCase().replace(/\s+/g, '-')}-fatemold.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }
    
    setIsCapturing(false);
  };

  const handleShare = async () => {
    if (!navigator.share) {
      // Fallback to save image if Web Share API not available
      await handleSaveImage();
      return;
    }

    setIsCapturing(true);
    
    const blob = await captureImage();
    if (blob) {
      const file = new File([blob], `${characterName}-fatemold.png`, { type: 'image/png' });
      
      try {
        await navigator.share({
          title: `${characterName} - Fatemold`,
          text: `Check out my ${gameName} character: ${characterName}! Created with Fatemold.`,
          files: [file],
        });
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
      } catch (error) {
        // User cancelled or share failed, try without file
        if ((error as Error).name !== 'AbortError') {
          try {
            await navigator.share({
              title: `${characterName} - Fatemold`,
              text: `Check out my ${gameName} character: ${characterName}! Created with Fatemold.`,
            });
          } catch {
            // Fallback to download
            await handleSaveImage();
          }
        }
      }
    }
    
    setIsCapturing(false);
  };

  const canShare = typeof navigator !== 'undefined' && !!navigator.share;

  return (
    <div className={`flex gap-2 justify-center ${className}`}>
      {/* Save as Image Button */}
      <button
        onClick={handleSaveImage}
        disabled={isCapturing}
        className="flex items-center gap-2 px-3 py-2 bg-wood-dark/50 hover:bg-wood-dark/70 
                   border border-wood-light/30 text-parchment-dark hover:text-parchment
                   transition-all duration-200 text-[10px] uppercase tracking-wider
                   disabled:opacity-50 disabled:cursor-not-allowed"
        title="Save as image"
      >
        {showSuccess ? (
          <Check className="w-3 h-3 text-fire-bright" />
        ) : (
          <Download className="w-3 h-3" />
        )}
        <span>Save</span>
      </button>

      {/* Share Button */}
      <button
        onClick={handleShare}
        disabled={isCapturing}
        className="flex items-center gap-2 px-3 py-2 bg-fire-dark/30 hover:bg-fire-dark/50 
                   border border-fire-medium/30 text-fire-medium hover:text-fire-bright
                   transition-all duration-200 text-[10px] uppercase tracking-wider
                   disabled:opacity-50 disabled:cursor-not-allowed"
        title={canShare ? "Share to social" : "Share character"}
      >
        {isCapturing ? (
          <div className="w-3 h-3 border border-fire-medium border-t-transparent rounded-full animate-spin" />
        ) : (
          <Share2 className="w-3 h-3" />
        )}
        <span>Share</span>
      </button>
    </div>
  );
};
