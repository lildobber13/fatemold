import { useState, type RefObject } from "react";
import html2canvas from "html2canvas";
import { Download, Check } from "lucide-react";
import woodTexture from "@/assets/wood-texture.png";

interface ShareButtonProps {
  targetRef: RefObject<HTMLDivElement | null>;
  characterName: string;
  className?: string;
}

export const ShareButton = ({ targetRef, characterName, className }: ShareButtonProps) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const getHslVar = (name: string, fallback: string) => {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();
    return raw ? `hsl(${raw})` : fallback;
  };

  const loadImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  };

  const createOffscreenCaptureRoot = (nodeToClone: HTMLElement) => {
    // Clone into an off-screen, padded container so html2canvas never clips borders/shadows/content.
    const root = document.createElement("div");
    root.style.position = "fixed";
    root.style.left = "-10000px";
    root.style.top = "0";
    root.style.zIndex = "-1";
    root.style.pointerEvents = "none";
    root.style.padding = "24px";

    const clone = nodeToClone.cloneNode(true) as HTMLElement;
    clone.style.margin = "0";
    clone.style.overflow = "visible";
    clone.style.height = "auto";
    clone.style.maxHeight = "none";
    clone.style.width = "auto";
    clone.style.maxWidth = "none";

    root.appendChild(clone);
    document.body.appendChild(root);

    return {
      root,
      clone,
      cleanup: () => {
        try {
          document.body.removeChild(root);
        } catch {
          // ignore
        }
      },
    };
  };

  const createPortraitCanvasFromSource = async (sourceCanvas: HTMLCanvasElement) => {
    // Social-friendly portrait (9:16)
    const outW = 1080;
    const outH = 1920;
    const topPad = 220;    // space for "Fatemold" title at top
    const sidePad = 40;    // minimal side padding for max card width
    const bottomPad = 60;  // minimal bottom padding

    const out = document.createElement("canvas");
    out.width = outW;
    out.height = outH;

    const ctx = out.getContext("2d");
    if (!ctx) throw new Error("Failed to create canvas context");

    // Draw wood texture background (tiled if needed)
    try {
      const woodImg = await loadImage(woodTexture);
      // Scale to cover the canvas while maintaining aspect ratio
      const scale = Math.max(outW / woodImg.width, outH / woodImg.height);
      const scaledW = woodImg.width * scale;
      const scaledH = woodImg.height * scale;
      const offsetX = (outW - scaledW) / 2;
      const offsetY = (outH - scaledH) / 2;
      ctx.drawImage(woodImg, offsetX, offsetY, scaledW, scaledH);
      
      // Add dark overlay for better contrast
      ctx.fillStyle = "rgba(10, 5, 3, 0.7)";
      ctx.fillRect(0, 0, outW, outH);
    } catch {
      // Fallback to solid color if texture fails
      ctx.fillStyle = "hsl(20 14.3% 4.1%)";
      ctx.fillRect(0, 0, outW, outH);
    }

    // Draw "FATEMOLD" branding at the top
    ctx.fillStyle = getHslVar("--primary", "hsl(24.6 95% 53.1%)");
    ctx.font = "bold 72px 'Press Start 2P', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("FATEMOLD", outW / 2, 110);

    // Draw subtitle
    ctx.fillStyle = getHslVar("--muted-foreground", "hsl(24 5.4% 63.9%)");
    ctx.font = "16px 'Press Start 2P', monospace";
    ctx.fillText("SOULS CHARACTER RANDOMIZER", outW / 2, 170);

    // Draw decorative line
    ctx.strokeStyle = getHslVar("--primary", "hsl(24.6 95% 53.1%)");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(outW / 2 - 280, 200);
    ctx.lineTo(outW / 2 + 280, 200);
    ctx.stroke();

    // Calculate card placement
    const srcW = sourceCanvas.width;
    const srcH = sourceCanvas.height;

    const maxW = outW - sidePad * 2;
    const maxH = outH - topPad - bottomPad;
    const scale = Math.min(maxW / srcW, maxH / srcH);

    const drawW = Math.round(srcW * scale);
    const drawH = Math.round(srcH * scale);
    const dx = Math.round((outW - drawW) / 2);
    const dy = topPad + Math.round((maxH - drawH) / 2);

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sourceCanvas, dx, dy, drawW, drawH);

    return out;
  };

  const captureImage = async (): Promise<Blob | null> => {
    if (!targetRef.current) {
      console.error('No target element to capture');
      return null;
    }
    
    try {
      const element = targetRef.current;

      // Capture a padded off-screen clone so nothing gets clipped vertically.
      const { root, cleanup } = createOffscreenCaptureRoot(element);
      // Force layout so scroll sizes are correct.
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      root.offsetHeight;

      const captureW = Math.ceil(root.scrollWidth);
      const captureH = Math.ceil(root.scrollHeight);

      const sourceCanvas = await html2canvas(root, {
        backgroundColor: null,
        scale: 3,
        logging: false,
        useCORS: true,
        allowTaint: true,
        width: captureW,
        height: captureH,
        windowWidth: captureW,
        windowHeight: captureH,
      });

      cleanup();

      const canvas = await createPortraitCanvasFromSource(sourceCanvas);
      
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
