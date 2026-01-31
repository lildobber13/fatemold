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

export const FireBackground = () => {
  const [embers, setEmbers] = useState<Ember[]>([]);

  useEffect(() => {
    const newEmbers: Ember[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: 2 + Math.random() * 4,
    }));
    setEmbers(newEmbers);
  }, []);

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

      {/* Dark overlay to make embers pop - lighter to show wood */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'hsl(20, 30%, 5%, 0.3)'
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

      {/* Corner fire glows - brighter against dark overlay */}
      <div 
        className="absolute inset-0 animate-pulse"
        style={{
          animationDuration: '2s',
          background: `
            radial-gradient(ellipse 40% 40% at 0% 0%, hsl(25, 100%, 50%, 0.5) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 100% 0%, hsl(30, 95%, 48%, 0.45) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 0% 100%, hsl(20, 90%, 50%, 0.45) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 100% 100%, hsl(28, 100%, 55%, 0.5) 0%, transparent 70%)
          `
        }}
      />

      {/* Secondary fire glow layer for flickering effect */}
      <div 
        className="absolute inset-0"
        style={{
          animation: 'fire-flicker 0.15s ease-in-out infinite alternate',
          background: `
            radial-gradient(ellipse 30% 30% at 5% 5%, hsl(35, 100%, 60%, 0.35) 0%, transparent 60%),
            radial-gradient(ellipse 30% 30% at 95% 5%, hsl(40, 100%, 58%, 0.3) 0%, transparent 60%),
            radial-gradient(ellipse 30% 30% at 5% 95%, hsl(30, 95%, 58%, 0.3) 0%, transparent 60%),
            radial-gradient(ellipse 30% 30% at 95% 95%, hsl(35, 100%, 62%, 0.35) 0%, transparent 60%)
          `
        }}
      />

      {/* Vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 30%, hsl(15, 40%, 3%, 0.6) 100%)`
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
            backgroundColor: `hsl(${25 + Math.random() * 20}, 100%, ${60 + Math.random() * 20}%)`,
            boxShadow: `0 0 ${ember.size * 3}px hsl(30, 100%, 50%), 0 0 ${ember.size * 6}px hsl(25, 90%, 40%)`,
            animation: `float-ember ${ember.duration}s ease-in-out infinite`,
            animationDelay: `${ember.delay}s`,
            opacity: 0.8,
          }}
        />
      ))}
    </div>
  );
};
