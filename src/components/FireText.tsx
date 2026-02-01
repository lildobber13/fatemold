import { useEffect, useState, useMemo } from "react";

interface FireTextProps {
  text: string;
  className?: string;
  isAnimating?: boolean;
  delayMs?: number;
}

export const FireText = ({ 
  text, 
  className = "", 
  isAnimating = true,
  delayMs = 0 
}: FireTextProps) => {
  const [visibleChars, setVisibleChars] = useState(isAnimating ? 0 : text.length);
  const [showGlow, setShowGlow] = useState(false);

  // Memoize character array to prevent recalculation
  const chars = useMemo(() => text.split(""), [text]);

  useEffect(() => {
    if (!isAnimating) {
      setVisibleChars(text.length);
      setShowGlow(true);
      return;
    }

    setVisibleChars(0);
    setShowGlow(false);

    // Start animation after delay
    const startTimeout = setTimeout(() => {
      let charIndex = 0;
      const intervalTime = Math.max(30, 400 / text.length); // Faster for longer text
      
      const interval = setInterval(() => {
        charIndex++;
        setVisibleChars(charIndex);
        
        if (charIndex >= text.length) {
          clearInterval(interval);
          // Show final glow effect
          setTimeout(() => setShowGlow(true), 100);
        }
      }, intervalTime);

      return () => clearInterval(interval);
    }, delayMs);

    return () => clearTimeout(startTimeout);
  }, [text, isAnimating, delayMs]);

  return (
    <span 
      className={`inline-block ${className} ${showGlow ? 'fire-text-glow' : ''}`}
      aria-label={text}
    >
      {chars.map((char, index) => (
        <span
          key={`${index}-${char}`}
          className={`
            inline-block transition-all duration-150
            ${index < visibleChars 
              ? 'opacity-100 fire-char-visible' 
              : 'opacity-0 scale-50'
            }
            ${index === visibleChars - 1 && visibleChars < text.length 
              ? 'fire-char-burning' 
              : ''
            }
          `}
          style={{
            transitionDelay: `${index * 10}ms`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
};
