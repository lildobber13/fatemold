import { useState, type RefObject } from "react";
import html2canvas from "html2canvas";
import { Download, Check } from "lucide-react";

interface ShareButtonProps {
  targetRef: RefObject<HTMLDivElement | null>;
  characterName: string;
  className?: string;
}

export const ShareButton = ({ targetRef, characterName, className }: ShareButtonProps) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const captureImage = async (): Promise<Blob | null> => {
    if (!targetRef.current) {
      console.error('No target element to capture');
      return null;
    }
    
    try {
      const element = targetRef.current;
      const rect = element.getBoundingClientRect();
      
      // Capture at actual element size with high scale for quality
      const canvas = await html2canvas(element, {
        backgroundColor: '#1a0f0a',
        scale: 2,
        logging: false,
        useCORS: true,
        allowTaint: true,
        width: rect.width,
        height: rect.height,
        scrollX: 0,
        scrollY: 0,
        windowWidth: rect.width,
        windowHeight: rect.height,
      });
      
      return new Promise((resolve) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              console.error('Failed to create blob from canvas');
            }
            resolve(blob);
          },
          'image/png',
          1.0
        );
      });
    } catch (error) {
      console.error('Failed to capture image:', error);
      return null;
    }
  };

  const handleSaveImage = async () => {
    setIsCapturing(true);
    
    try {
      const blob = await captureImage();
      if (!blob) {
        console.error('No blob generated');
        setIsCapturing(false);
        return;
      }
      
      const fileName = `${characterName.toLowerCase().replace(/\s+/g, '-')}-fatemold.png`;
      
      // Always use download approach - most reliable across devices
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      
      // Small delay before cleanup
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 100);
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    } catch (error) {
      console.error('Save failed:', error);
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
        title="Save Image"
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
