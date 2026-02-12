import { useEffect, useState, useRef, useMemo } from "react";
import woodTexture from "@/assets/wood-texture.png";

interface Ember {
  id: number;
  x: number;
  startY: number;
  delay: number;
  duration: number;
  size: number;
  isIntenseOnly: boolean;
}

interface FireBackgroundProps {
  isIntense?: boolean;
}

export const FireBackground = ({ isIntense = false }: FireBackgroundProps) => {
  const [embers, setEmbers] = useState<Ember[]>([]);
  const [intensityLevel, setIntensityLevel] = useState(0);
  const embersInitialized = useRef(false);

  useEffect(() => {
    const targetLevel = isIntense ? 1 : 0;
    const step = isIntense ? 0.15 : 0.03;
    const interval = setInterval(() => {
      setIntensityLevel(prev => {
        const diff = targetLevel - prev;
        if (Math.abs(diff) < 0.005) {
          clearInterval(interval);
          return targetLevel;
        }
        return prev + diff * step;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [isIntense]);

  useEffect(() => {
    if (embersInitialized.current) return;
    embersInitialized.current = true;
    
    const baseEmberCount = 20;
    const baseEmbers: Ember[] = Array.from({ length: baseEmberCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      startY: 85 + Math.random() * 15,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 4,
      size: 3 + Math.random() * 5,
      isIntenseOnly: false,
    }));
    
    const intenseEmberCount = 35;
    const intenseEmbers: Ember[] = Array.from({ length: intenseEmberCount }, (_, i) => ({
      id: baseEmberCount + i,
      x: Math.random() * 100,
      startY: 90 + Math.random() * 10,
      delay: Math.random() * 3,
      duration: 4 + Math.random() * 3,
      size: 4 + Math.random() * 6,
      isIntenseOnly: true,
    }));
    
    setEmbers([...baseEmbers, ...intenseEmbers]);
  }, []);

  // Memoize base embers (always visible, never re-render)
  const baseEmberElements = useMemo(() => {
    return embers
      .filter(e => !e.isIntenseOnly)
      .map(ember => {
        const animation = ember.id % 2 === 0 ? 'rise-ember' : 'rise-ember-alt';
        return (
          <div
            key={ember.id}
            className="absolute rounded-full"
            style={{
              left: `${ember.x}%`,
              top: `${ember.startY}%`,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              backgroundColor: `hsl(${25 + ember.id % 15}, 100%, 65%)`,
              boxShadow: `0 0 ${ember.size * 2}px hsl(30, 100%, 55%), 0 0 ${ember.size * 4}px hsl(25, 95%, 45%), 0 0 ${ember.size * 6}px hsl(20, 90%, 35%)`,
              willChange: 'transform, opacity',
              animation: `${animation} ${ember.duration}s ease-out infinite`,
              animationDelay: `${ember.delay}s`,
            }}
          />
        );
      });
  }, [embers]);

  // Intense embers need opacity tied to intensityLevel
  const intenseEmberElements = embers
    .filter(e => e.isIntenseOnly)
    .map(ember => {
      const animation = ember.id % 2 === 0 ? 'rise-ember' : 'rise-ember-alt';
      const emberOpacity = Math.min(1, intensityLevel * 2.5);
      return (
        <div
          key={ember.id}
          className="absolute rounded-full"
          style={{
            left: `${ember.x}%`,
            top: `${ember.startY}%`,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            backgroundColor: `hsl(${25 + ember.id % 15}, 100%, 65%)`,
            boxShadow: `0 0 ${ember.size * 2}px hsl(30, 100%, 55%), 0 0 ${ember.size * 4}px hsl(25, 95%, 45%), 0 0 ${ember.size * 6}px hsl(20, 90%, 35%)`,
            willChange: 'transform, opacity',
            opacity: emberOpacity,
            animation: `${animation} ${ember.duration}s ease-out infinite`,
            animationDelay: `${ember.delay}s`,
            visibility: emberOpacity < 0.01 ? 'hidden' as const : 'visible' as const,
          }}
        />
      );
    });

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

      {/* Dark overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: `hsl(20, 30%, 5%, ${0.35 - 0.15 * intensityLevel})`
        }}
      />

      {/* TOP EDGE FLAMES */}
      <div 
        className="absolute top-0 left-[5%]"
        style={{
          width: `${28 + intensityLevel * 8}%`,
          height: `${28 + intensityLevel * 12}%`,
          background: `radial-gradient(ellipse 100% 80% at 50% 0%, hsl(25, 100%, 55%, ${0.5 + intensityLevel * 0.3}) 0%, hsl(30, 90%, 45%, ${0.25 + intensityLevel * 0.2}) 40%, transparent 70%)`,
          filter: `blur(${22 + intensityLevel * 10}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-1 3s ease-in-out infinite',
        }}
      />
      <div 
        className="absolute top-0 left-[35%]"
        style={{
          width: `${35 + intensityLevel * 10}%`,
          height: `${32 + intensityLevel * 15}%`,
          background: `radial-gradient(ellipse 100% 70% at 50% 0%, hsl(30, 100%, 50%, ${0.6 + intensityLevel * 0.3}) 0%, hsl(25, 85%, 40%, ${0.3 + intensityLevel * 0.25}) 50%, transparent 75%)`,
          filter: `blur(${28 + intensityLevel * 12}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-2 4s ease-in-out infinite 0.5s',
        }}
      />
      <div 
        className="absolute top-0 left-[68%]"
        style={{
          width: `${25 + intensityLevel * 8}%`,
          height: `${25 + intensityLevel * 10}%`,
          background: `radial-gradient(ellipse 100% 90% at 50% 0%, hsl(35, 100%, 58%, ${0.45 + intensityLevel * 0.3}) 0%, hsl(28, 90%, 42%, ${0.2 + intensityLevel * 0.2}) 45%, transparent 70%)`,
          filter: `blur(${20 + intensityLevel * 10}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-1 3.5s ease-in-out infinite 1s',
        }}
      />

      {/* BOTTOM EDGE FLAMES */}
      <div 
        className="absolute bottom-0 left-[0%]"
        style={{
          width: `${35 + intensityLevel * 10}%`,
          height: `${30 + intensityLevel * 14}%`,
          background: `radial-gradient(ellipse 100% 80% at 50% 100%, hsl(20, 95%, 52%, ${0.55 + intensityLevel * 0.35}) 0%, hsl(25, 85%, 40%, ${0.28 + intensityLevel * 0.22}) 45%, transparent 75%)`,
          filter: `blur(${24 + intensityLevel * 12}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-2 3.8s ease-in-out infinite 0.3s',
        }}
      />
      <div 
        className="absolute bottom-0 left-[30%]"
        style={{
          width: `${32 + intensityLevel * 10}%`,
          height: `${28 + intensityLevel * 12}%`,
          background: `radial-gradient(ellipse 100% 75% at 50% 100%, hsl(28, 100%, 55%, ${0.5 + intensityLevel * 0.35}) 0%, hsl(22, 90%, 42%, ${0.22 + intensityLevel * 0.22}) 50%, transparent 70%)`,
          filter: `blur(${22 + intensityLevel * 11}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-1 4.2s ease-in-out infinite',
        }}
      />
      <div 
        className="absolute bottom-0 left-[60%]"
        style={{
          width: `${35 + intensityLevel * 10}%`,
          height: `${32 + intensityLevel * 14}%`,
          background: `radial-gradient(ellipse 100% 85% at 50% 100%, hsl(32, 100%, 50%, ${0.6 + intensityLevel * 0.35}) 0%, hsl(26, 88%, 38%, ${0.28 + intensityLevel * 0.22}) 40%, transparent 70%)`,
          filter: `blur(${26 + intensityLevel * 12}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-2 3.2s ease-in-out infinite 0.8s',
        }}
      />

      {/* LEFT EDGE FLAMES */}
      <div 
        className="absolute left-0 top-[10%]"
        style={{
          width: `${20 + intensityLevel * 10}%`,
          height: `${30 + intensityLevel * 12}%`,
          background: `radial-gradient(ellipse 80% 100% at 0% 50%, hsl(22, 95%, 50%, ${0.48 + intensityLevel * 0.32}) 0%, hsl(28, 85%, 38%, ${0.22 + intensityLevel * 0.2}) 45%, transparent 70%)`,
          filter: `blur(${22 + intensityLevel * 10}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-3 4s ease-in-out infinite',
        }}
      />
      <div 
        className="absolute left-0 top-[40%]"
        style={{
          width: `${24 + intensityLevel * 12}%`,
          height: `${35 + intensityLevel * 14}%`,
          background: `radial-gradient(ellipse 75% 100% at 0% 50%, hsl(26, 100%, 53%, ${0.52 + intensityLevel * 0.35}) 0%, hsl(30, 90%, 40%, ${0.26 + intensityLevel * 0.24}) 50%, transparent 75%)`,
          filter: `blur(${24 + intensityLevel * 12}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-4 3.5s ease-in-out infinite 0.6s',
        }}
      />
      <div 
        className="absolute left-0 top-[72%]"
        style={{
          width: `${18 + intensityLevel * 10}%`,
          height: `${26 + intensityLevel * 12}%`,
          background: `radial-gradient(ellipse 85% 100% at 0% 50%, hsl(30, 100%, 48%, ${0.45 + intensityLevel * 0.3}) 0%, hsl(24, 88%, 36%, ${0.18 + intensityLevel * 0.18}) 40%, transparent 65%)`,
          filter: `blur(${20 + intensityLevel * 10}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-3 4.5s ease-in-out infinite 1.2s',
        }}
      />

      {/* RIGHT EDGE FLAMES */}
      <div 
        className="absolute right-0 top-[5%]"
        style={{
          width: `${22 + intensityLevel * 12}%`,
          height: `${34 + intensityLevel * 14}%`,
          background: `radial-gradient(ellipse 80% 100% at 100% 50%, hsl(28, 100%, 52%, ${0.52 + intensityLevel * 0.35}) 0%, hsl(32, 88%, 40%, ${0.25 + intensityLevel * 0.22}) 48%, transparent 72%)`,
          filter: `blur(${23 + intensityLevel * 12}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-4 3.8s ease-in-out infinite 0.4s',
        }}
      />
      <div 
        className="absolute right-0 top-[38%]"
        style={{
          width: `${20 + intensityLevel * 10}%`,
          height: `${30 + intensityLevel * 12}%`,
          background: `radial-gradient(ellipse 78% 100% at 100% 50%, hsl(24, 95%, 55%, ${0.48 + intensityLevel * 0.32}) 0%, hsl(28, 85%, 42%, ${0.22 + intensityLevel * 0.2}) 45%, transparent 70%)`,
          filter: `blur(${21 + intensityLevel * 10}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-3 4.2s ease-in-out infinite',
        }}
      />
      <div 
        className="absolute right-0 top-[68%]"
        style={{
          width: `${24 + intensityLevel * 12}%`,
          height: `${28 + intensityLevel * 12}%`,
          background: `radial-gradient(ellipse 82% 100% at 100% 50%, hsl(30, 100%, 50%, ${0.5 + intensityLevel * 0.35}) 0%, hsl(26, 90%, 38%, ${0.24 + intensityLevel * 0.22}) 42%, transparent 68%)`,
          filter: `blur(${22 + intensityLevel * 11}px)`,
          willChange: 'transform, opacity',
          animation: 'flame-edge-4 3.4s ease-in-out infinite 0.9s',
        }}
      />

      {/* Intensity boost layer */}
      <div 
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: intensityLevel,
          background: `
            radial-gradient(ellipse 50% 40% at 50% 0%, hsl(30, 100%, 55%, 0.4) 0%, transparent 70%),
            radial-gradient(ellipse 50% 40% at 50% 100%, hsl(25, 95%, 50%, 0.4) 0%, transparent 70%),
            radial-gradient(ellipse 40% 50% at 0% 50%, hsl(28, 100%, 52%, 0.35) 0%, transparent 70%),
            radial-gradient(ellipse 40% 50% at 100% 50%, hsl(32, 100%, 54%, 0.35) 0%, transparent 70%)
          `,
          filter: 'blur(30px)',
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

      {/* Vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent ${30 + 10 * intensityLevel}%, hsl(15, 40%, 3%, ${0.55 - 0.1 * intensityLevel}) 100%)`
        }}
      />

      {/* Rising fire embers */}
      {baseEmberElements}
      {intenseEmberElements}
    </div>
  );
};
