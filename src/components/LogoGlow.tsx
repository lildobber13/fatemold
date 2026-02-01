import { useEffect, useState } from "react";

interface GlowSpot {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  hue: number;
  duration: number;
  delay: number;
}

export const LogoGlow = () => {
  const [glowSpots, setGlowSpots] = useState<GlowSpot[]>([]);

  useEffect(() => {
    // Create random glow spots
    const spots: GlowSpot[] = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: 20 + Math.random() * 60, // 20-80% horizontal spread
      y: 30 + Math.random() * 40, // 30-70% vertical spread
      size: 80 + Math.random() * 120, // 80-200px
      opacity: 0.3 + Math.random() * 0.4, // 0.3-0.7
      hue: 20 + Math.random() * 20, // 20-40 (orange-yellow range)
      duration: 2 + Math.random() * 3, // 2-5 seconds
      delay: Math.random() * 2, // 0-2 second delay
    }));
    setGlowSpots(spots);

    // Periodically randomize some spots for variation
    const interval = setInterval(() => {
      setGlowSpots(prev => prev.map(spot => ({
        ...spot,
        opacity: 0.3 + Math.random() * 0.4,
        duration: 2 + Math.random() * 3,
      })));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      <style>{`
        @keyframes glow-flicker {
          0%, 100% { 
            opacity: var(--glow-opacity); 
            transform: translate(-50%, -50%) scale(1);
          }
          25% { 
            opacity: calc(var(--glow-opacity) * 0.6); 
            transform: translate(-50%, -50%) scale(0.9);
          }
          50% { 
            opacity: calc(var(--glow-opacity) * 1.2); 
            transform: translate(-50%, -50%) scale(1.1);
          }
          75% { 
            opacity: calc(var(--glow-opacity) * 0.8); 
            transform: translate(-50%, -50%) scale(0.95);
          }
        }
      `}</style>
      
      {glowSpots.map((spot) => (
        <div
          key={spot.id}
          className="absolute rounded-full"
          style={{
            left: `${spot.x}%`,
            top: `${spot.y}%`,
            width: `${spot.size}px`,
            height: `${spot.size}px`,
            background: `radial-gradient(circle, hsl(${spot.hue}, 100%, 55%, ${spot.opacity}) 0%, hsl(${spot.hue + 5}, 90%, 45%, ${spot.opacity * 0.5}) 40%, transparent 70%)`,
            filter: `blur(${30 + spot.size * 0.2}px)`,
            animation: `glow-flicker ${spot.duration}s ease-in-out infinite`,
            animationDelay: `${spot.delay}s`,
            ['--glow-opacity' as string]: spot.opacity,
          }}
        />
      ))}
      
      {/* Central warm glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: '200px',
          height: '150px',
          background: 'radial-gradient(ellipse, hsl(28, 100%, 50%, 0.35) 0%, hsl(25, 90%, 40%, 0.15) 50%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'glow-flicker 3s ease-in-out infinite',
          ['--glow-opacity' as string]: 0.35,
        }}
      />
    </div>
  );
};
