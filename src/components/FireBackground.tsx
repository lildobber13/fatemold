import { useEffect, useState } from "react";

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
    const newEmbers: Ember[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 2,
      size: 2 + Math.random() * 3,
    }));
    setEmbers(newEmbers);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Pixelated wood plank tabletop - top down view */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundColor: 'hsl(25, 30%, 15%)',
          backgroundImage: `
            /* Horizontal wood planks */
            repeating-linear-gradient(
              0deg,
              transparent 0px,
              transparent 60px,
              hsl(20, 25%, 10%) 60px,
              hsl(20, 25%, 10%) 64px
            ),
            /* Vertical grain lines */
            repeating-linear-gradient(
              90deg,
              transparent 0px,
              transparent 8px,
              hsl(28, 20%, 18%) 8px,
              hsl(28, 20%, 18%) 12px,
              transparent 12px,
              transparent 40px,
              hsl(24, 22%, 14%) 40px,
              hsl(24, 22%, 14%) 44px
            ),
            /* Wood knots scattered */
            radial-gradient(ellipse 12px 8px at 15% 25%, hsl(20, 30%, 12%) 0%, transparent 100%),
            radial-gradient(ellipse 10px 6px at 75% 45%, hsl(22, 28%, 11%) 0%, transparent 100%),
            radial-gradient(ellipse 14px 10px at 45% 75%, hsl(18, 32%, 10%) 0%, transparent 100%),
            radial-gradient(ellipse 8px 6px at 85% 85%, hsl(20, 25%, 13%) 0%, transparent 100%),
            /* Base wood color variation */
            linear-gradient(
              180deg,
              hsl(26, 28%, 16%) 0%,
              hsl(24, 30%, 14%) 25%,
              hsl(28, 26%, 17%) 50%,
              hsl(22, 32%, 13%) 75%,
              hsl(26, 28%, 15%) 100%
            )
          `,
          imageRendering: 'pixelated',
        }}
      />

      {/* Pixel grid overlay for 8-bit effect */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(hsl(0, 0%, 0%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(0, 0%, 0%) 1px, transparent 1px)
          `,
          backgroundSize: '4px 4px',
        }}
      />

      {/* Fire glow from edges - like torches around the table */}
      <div 
        className="absolute inset-0 fire-glow"
        style={{
          background: `
            radial-gradient(ellipse 40% 30% at 0% 50%, hsl(25, 90%, 45%, 0.15) 0%, transparent 70%),
            radial-gradient(ellipse 40% 30% at 100% 50%, hsl(30, 85%, 50%, 0.12) 0%, transparent 70%),
            radial-gradient(ellipse 30% 40% at 50% 0%, hsl(20, 80%, 40%, 0.08) 0%, transparent 60%),
            radial-gradient(ellipse 30% 40% at 50% 100%, hsl(28, 95%, 48%, 0.2) 0%, transparent 60%)
          `
        }}
      />

      {/* Subtle vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 30%, hsl(20, 30%, 5%, 0.6) 100%)`
        }}
      />

      {/* Floating dust/ember particles */}
      {embers.map((ember) => (
        <div
          key={ember.id}
          className="absolute rounded-full opacity-60"
          style={{
            left: `${ember.x}%`,
            top: `${ember.y}%`,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            backgroundColor: `hsl(35, 80%, 70%)`,
            boxShadow: `0 0 ${ember.size * 2}px hsl(30, 90%, 60%)`,
            animation: `float-dust ${ember.duration}s ease-in-out infinite alternate`,
            animationDelay: `${ember.delay}s`,
          }}
        />
      ))}
    </div>
  );
};
