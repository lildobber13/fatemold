import { useEffect, useState, useMemo } from "react";
import woodTexture from "@/assets/wood-texture.png";

interface Ember {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  size: number;
}

interface FlameGlow {
  id: number;
  edge: 'top' | 'bottom' | 'left' | 'right';
  position: number; // 0-100 along the edge
  size: number;
  opacity: number;
  delay: number;
  duration: number;
  drift: number; // how much it moves along the edge
}

interface FireBackgroundProps {
  isIntense?: boolean;
}

export const FireBackground = ({ isIntense = false }: FireBackgroundProps) => {
  const [embers, setEmbers] = useState<Ember[]>([]);
  const [intensityLevel, setIntensityLevel] = useState(0);
  const [flameGlows, setFlameGlows] = useState<FlameGlow[]>([]);

  // Generate flame glows that move along edges
  useEffect(() => {
    const edges: FlameGlow['edge'][] = ['top', 'bottom', 'left', 'right'];
    const glowCount = 12 + Math.floor(8 * intensityLevel);
    
    const newGlows: FlameGlow[] = Array.from({ length: glowCount }, (_, i) => ({
      id: i,
      edge: edges[Math.floor(Math.random() * edges.length)],
      position: Math.random() * 100,
      size: 15 + Math.random() * 35 + 10 * intensityLevel,
      opacity: 0.3 + Math.random() * 0.4 + 0.2 * intensityLevel,
      delay: Math.random() * 5,
      duration: 2 + Math.random() * 4,
      drift: 10 + Math.random() * 30,
    }));
    
    setFlameGlows(newGlows);
  }, [Math.floor(intensityLevel * 3)]); // Update at 3 discrete levels

  // Smooth fade transition for intensity
  useEffect(() => {
    const targetLevel = isIntense ? 1 : 0;
    const step = isIntense ? 0.15 : 0.08;
    const interval = setInterval(() => {
      setIntensityLevel(prev => {
        const diff = targetLevel - prev;
        if (Math.abs(diff) < 0.01) {
          clearInterval(interval);
          return targetLevel;
        }
        return prev + diff * step;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [isIntense]);

  // Discretize intensity for ember updates
  const discreteIntensity = Math.floor(intensityLevel * 5);

  useEffect(() => {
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

  // Helper to get flame glow position styles
  const getFlameStyle = (glow: FlameGlow) => {
    const baseHue = 20 + Math.random() * 20;
    const baseLightness = 50 + Math.random() * 15;
    
    let positionStyle: React.CSSProperties = {};
    let gradientDirection = '';
    
    switch (glow.edge) {
      case 'top':
        positionStyle = { top: 0, left: `${glow.position}%` };
        gradientDirection = 'to bottom';
        break;
      case 'bottom':
        positionStyle = { bottom: 0, left: `${glow.position}%` };
        gradientDirection = 'to top';
        break;
      case 'left':
        positionStyle = { left: 0, top: `${glow.position}%` };
        gradientDirection = 'to right';
        break;
      case 'right':
        positionStyle = { right: 0, top: `${glow.position}%` };
        gradientDirection = 'to left';
        break;
    }
    
    const isVertical = glow.edge === 'left' || glow.edge === 'right';
    
    return {
      ...positionStyle,
      width: isVertical ? `${glow.size}%` : `${glow.size * 1.5}%`,
      height: isVertical ? `${glow.size * 1.5}%` : `${glow.size}%`,
      background: `radial-gradient(ellipse at ${glow.edge === 'right' ? '100%' : glow.edge === 'left' ? '0%' : '50%'} ${glow.edge === 'bottom' ? '100%' : glow.edge === 'top' ? '0%' : '50%'}, 
        hsl(${baseHue}, 100%, ${baseLightness}%, ${glow.opacity}) 0%, 
        hsl(${baseHue + 10}, 90%, ${baseLightness - 10}%, ${glow.opacity * 0.5}) 40%,
        transparent 70%)`,
      transform: 'translate(-50%, -50%)',
      animation: `flame-dance-${glow.id % 4} ${glow.duration}s ease-in-out infinite`,
      animationDelay: `${glow.delay}s`,
    };
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Custom keyframes for flame movement */}
      <style>{`
        @keyframes flame-dance-0 {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
          25% { transform: translate(-30%, -50%) scale(1.2); opacity: 0.9; }
          50% { transform: translate(-50%, -40%) scale(0.8); opacity: 0.5; }
          75% { transform: translate(-70%, -50%) scale(1.1); opacity: 0.8; }
        }
        @keyframes flame-dance-1 {
          0%, 100% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.7; }
          33% { transform: translate(-40%, -60%) scale(1.3); opacity: 0.4; }
          66% { transform: translate(-60%, -40%) scale(1); opacity: 0.9; }
        }
        @keyframes flame-dance-2 {
          0%, 100% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.5; }
          20% { transform: translate(-50%, -30%) scale(0.7); opacity: 0.8; }
          40% { transform: translate(-30%, -50%) scale(1.4); opacity: 0.6; }
          60% { transform: translate(-50%, -70%) scale(0.9); opacity: 0.9; }
          80% { transform: translate(-70%, -50%) scale(1.2); opacity: 0.5; }
        }
        @keyframes flame-dance-3 {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          50% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.3; }
        }
        @keyframes flame-pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
      `}</style>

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

      {/* Dark overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: `hsl(20, 30%, 5%, ${0.3 - 0.15 * intensityLevel})`
        }}
      />

      {/* Flame shadow effect */}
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

      {/* Pixel grid overlay */}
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

      {/* Dynamic edge flame glows */}
      {flameGlows.map((glow) => (
        <div
          key={glow.id}
          className="absolute pointer-events-none"
          style={getFlameStyle(glow)}
        />
      ))}

      {/* Subtle base glow on all edges */}
      <div 
        className="absolute inset-0"
        style={{
          animation: 'flame-pulse 3s ease-in-out infinite',
          background: `
            linear-gradient(to bottom, hsl(25, 100%, 50%, ${0.15 + 0.1 * intensityLevel}) 0%, transparent 15%),
            linear-gradient(to top, hsl(20, 90%, 45%, ${0.15 + 0.1 * intensityLevel}) 0%, transparent 15%),
            linear-gradient(to right, hsl(30, 95%, 48%, ${0.12 + 0.08 * intensityLevel}) 0%, transparent 12%),
            linear-gradient(to left, hsl(28, 100%, 52%, ${0.12 + 0.08 * intensityLevel}) 0%, transparent 12%)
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

      {/* Vignette */}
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
