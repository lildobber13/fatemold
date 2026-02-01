import { useState } from "react";
import { Download, Check } from "lucide-react";
import woodTexture from "@/assets/wood-texture.png";
import fatemoldLogo from "@/assets/fatemold-logo.png";
import { renderFatemoldPortraitBlob, type ExportCharacter } from "@/lib/export/fatemoldPortrait";

interface ShareButtonProps {
  gameName: string;
  character: ExportCharacter;
  characterName: string;
  className?: string;
}

export const ShareButton = ({ gameName, character, characterName, className }: ShareButtonProps) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const captureImage = async (): Promise<Blob | null> => {
    try {
      // New approach: draw export directly from data (no DOM capture => no clipping).
      return await renderFatemoldPortraitBlob({
        gameName,
        character,
        woodTextureSrc: woodTexture,
        logoSrc: fatemoldLogo,
      });
    } catch (error) {
      console.error("Failed to render export:", error);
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

      const file = new File([blob], fileName, { type: 'image/png' });

      // iOS cannot programmatically save directly into Photos.
      // Best UX is opening the system share sheet where the user picks “Save Image”.
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'Fatemold Character' });
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 2000);
          setIsCapturing(false);
          return;
        } catch (error) {
          // User cancelled or share failed; fall back to download.
          if ((error as Error).name === 'AbortError') {
            setIsCapturing(false);
            return;
          }
        }
      }
      
      // Fallback: downloads folder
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
        title="Share / Save Image"
      >
        {isCapturing ? (
          <div className="w-3 h-3 border border-fire-medium border-t-transparent rounded-full animate-spin" />
        ) : showSuccess ? (
          <Check className="w-3 h-3 text-fire-bright" />
        ) : (
          <Download className="w-3 h-3" />
        )}
        <span>Share / Save</span>
      </button>
    </div>
  );
};
