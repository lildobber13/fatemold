import { useEffect, useState } from "react";

interface Ember {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
}

export const FireBackground = () => {
  const [embers, setEmbers] = useState<Ember[]>([]);

  useEffect(() => {
    const newEmbers: Ember[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 2,
      size: 2 + Math.random() * 4,
    }));
    setEmbers(newEmbers);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Wood grain background */}
      <div className="absolute inset-0 wood-texture opacity-90" />
      
      {/* Dark vignette overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center bottom, transparent 0%, hsl(var(--background) / 0.3) 40%, hsl(var(--background) / 0.8) 100%)`
        }}
      />
      
      {/* Fire glow from bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-96 fire-glow"
        style={{
          background: `radial-gradient(ellipse 80% 50% at 50% 100%, hsl(var(--fire-bright) / 0.4) 0%, hsl(var(--fire-medium) / 0.2) 40%, transparent 70%)`
        }}
      />
      
      {/* Secondary fire glow */}
      <div 
        className="absolute bottom-0 left-1/4 right-1/4 h-64 fire-glow"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 50% 100%, hsl(var(--fire-dark) / 0.5) 0%, transparent 60%)`,
          animationDelay: '0.5s'
        }}
      />

      {/* Flickering embers */}
      {embers.map((ember) => (
        <div
          key={ember.id}
          className="absolute rounded-full"
          style={{
            left: `${ember.x}%`,
            bottom: '10%',
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            backgroundColor: `hsl(var(--fire-bright))`,
            boxShadow: `0 0 ${ember.size * 2}px hsl(var(--fire-medium))`,
            animation: `float-spark ${ember.duration}s ease-out infinite`,
            animationDelay: `${ember.delay}s`,
          }}
        />
      ))}
      
      {/* Ambient light flicker overlay */}
      <div 
        className="absolute inset-0 fire-glow"
        style={{
          background: `radial-gradient(ellipse at 50% 120%, hsl(var(--fire-glow) / 0.08) 0%, transparent 50%)`
        }}
      />
    </div>
  );
};
