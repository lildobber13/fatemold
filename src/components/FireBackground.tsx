import { useEffect, useState } from "react";
import woodTexture from "@/assets/wood-texture.png";

interface Ember {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  size: number;
}

interface FireBackgroundProps {
  isIntense?: boolean;
}

export const FireBackground = ({ isIntense = false }: FireBackgroundProps) => {
  const [embers, setEmbers] = useState<Ember[]>([]);
  const [intensityLevel, setIntensityLevel] = useState(0);

  // Smooth fade transition for intensity
  useEffect(() => {
    const targetLevel = isIntense ? 1 : 0;
    const step = isIntense ? 0.15 : 0.08; // Faster ramp up, slower fade out
    const interval = setInterval(() => {
      setIntensityLevel(prev => {
        const diff = targetLevel - prev;
        if (Math.abs(diff) < 0.01) {
          clearInterval(interval);
          return targetLevel;
        }
        return prev + diff * step;
      });
    }, 16); // ~60fps
    return () => clearInterval(interval);
  }, [isIntense]);

  // Discretize intensity for ember updates (only update at 5 steps)
  const discreteIntensity = Math.floor(intensityLevel * 5);

  useEffect(() => {
    // Base embers + extra based on intensity
    const baseEmbers = 20;
    const extraEmbers = Math.floor(30 * intensityLevel);
    const emberCount = baseEmbers + extraEmbers;
    
    const newEmbers: Ember[] = Array.from({ length: emberCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * (5 - 3 * intensityLevel),
      duration: 3 + Math.random() * 4 - 1.5 * intensityLevel,
      size: 2 + Math.random() * 4 + 2 * intensityLevel,
    }));
    setEmbers(newEmbers);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [discreteIntensity]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Tiled wood texture background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${woodTexture})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
          imageRendering: 'pixelated',
        }}
      />

      {/* Dark overlay to make embers pop - lighter when intense */}
      <div 
        className="absolute inset-0"
        style={{
          background: `hsl(20, 30%, 5%, ${0.3 - 0.15 * intensityLevel})`
        }}
      />

      {/* Flame shadow effect - wavy dark overlay from bottom */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 30% at 50% 120%, transparent 0%, hsl(15, 40%, 3%, 0.4) 60%),
            radial-gradient(ellipse 80% 40% at 20% 110%, transparent 0%, hsl(10, 35%, 5%, 0.3) 50%),
            radial-gradient(ellipse 80% 40% at 80% 110%, transparent 0%, hsl(10, 35%, 5%, 0.3) 50%)
          `
        }}
      />

      {/* Pixel grid overlay for enhanced 8-bit effect */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(hsl(0, 0%, 0%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(0, 0%, 0%) 1px, transparent 1px)
          `,
          backgroundSize: '4px 4px',
        }}
      />

      {/* Corner fire glows - brighter when intense */}
      <div 
        className="absolute inset-0"
        style={{
          animation: `pulse ${2 - 1.5 * intensityLevel}s ease-in-out infinite`,
          background: `
            radial-gradient(ellipse ${40 + 10 * intensityLevel}% ${40 + 10 * intensityLevel}% at 0% 0%, hsl(25, 100%, ${50 + 5 * intensityLevel}%, ${0.5 + 0.25 * intensityLevel}) 0%, transparent 70%),
            radial-gradient(ellipse ${40 + 10 * intensityLevel}% ${40 + 10 * intensityLevel}% at 100% 0%, hsl(30, 95%, ${48 + 5 * intensityLevel}%, ${0.45 + 0.25 * intensityLevel}) 0%, transparent 70%),
            radial-gradient(ellipse ${40 + 10 * intensityLevel}% ${40 + 10 * intensityLevel}% at 0% 100%, hsl(20, 90%, ${50 + 5 * intensityLevel}%, ${0.45 + 0.25 * intensityLevel}) 0%, transparent 70%),
            radial-gradient(ellipse ${40 + 10 * intensityLevel}% ${40 + 10 * intensityLevel}% at 100% 100%, hsl(28, 100%, ${55 + 5 * intensityLevel}%, ${0.5 + 0.25 * intensityLevel}) 0%, transparent 70%)
          `
        }}
      />

      {/* Secondary fire glow layer for flickering effect - faster when intense */}
      <div 
        className="absolute inset-0"
        style={{
          animation: `fire-flicker ${0.15 - 0.07 * intensityLevel}s ease-in-out infinite alternate`,
          background: `
            radial-gradient(ellipse ${30 + 10 * intensityLevel}% ${30 + 10 * intensityLevel}% at 5% 5%, hsl(35, 100%, ${60 + 5 * intensityLevel}%, ${0.35 + 0.2 * intensityLevel}) 0%, transparent 60%),
            radial-gradient(ellipse ${30 + 10 * intensityLevel}% ${30 + 10 * intensityLevel}% at 95% 5%, hsl(40, 100%, ${58 + 5 * intensityLevel}%, ${0.3 + 0.2 * intensityLevel}) 0%, transparent 60%),
            radial-gradient(ellipse ${30 + 10 * intensityLevel}% ${30 + 10 * intensityLevel}% at 5% 95%, hsl(30, 95%, ${58 + 5 * intensityLevel}%, ${0.3 + 0.2 * intensityLevel}) 0%, transparent 60%),
            radial-gradient(ellipse ${30 + 10 * intensityLevel}% ${30 + 10 * intensityLevel}% at 95% 95%, hsl(35, 100%, ${62 + 5 * intensityLevel}%, ${0.35 + 0.2 * intensityLevel}) 0%, transparent 60%)
          `
        }}
      />

      {/* Center glow burst - fades in with intensity */}
      {intensityLevel > 0.1 && (
        <div 
          className="absolute inset-0"
          style={{
            opacity: intensityLevel,
            animation: `pulse ${0.3 + 0.2 * (1 - intensityLevel)}s ease-in-out infinite`,
            background: `
              radial-gradient(ellipse 60% 60% at 50% 50%, hsl(30, 100%, 50%, ${0.15 * intensityLevel}) 0%, transparent 50%)
            `
          }}
        />
      )}

      {/* Vignette - slightly reduced when intense */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent ${30 + 10 * intensityLevel}%, hsl(15, 40%, 3%, ${0.6 - 0.1 * intensityLevel}) 100%)`
        }}
      />

      {/* Floating fire embers */}
      {embers.map((ember) => (
        <div
          key={ember.id}
          className="absolute rounded-full"
          style={{
            left: `${ember.x}%`,
            top: `${ember.y}%`,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            backgroundColor: `hsl(${25 - 5 * intensityLevel + Math.random() * 20}, 100%, ${60 + 5 * intensityLevel + Math.random() * 20}%)`,
            boxShadow: `0 0 ${ember.size * (3 + intensityLevel)}px hsl(30, 100%, ${50 + 5 * intensityLevel}%), 0 0 ${ember.size * (6 + 2 * intensityLevel)}px hsl(25, 90%, ${40 + 5 * intensityLevel}%)`,
            animation: `float-ember ${ember.duration}s ease-in-out infinite`,
            animationDelay: `${ember.delay}s`,
            opacity: 0.8 + 0.2 * intensityLevel,
          }}
        />
      ))}
    </div>
  );
};
