import { ReactNode, memo } from "react";

interface PixelCardProps {
  children: ReactNode;
  className?: string;
}

export const PixelCard = memo(({ children, className = "" }: PixelCardProps) => {
  return (
    <div 
      className={`
        relative bg-card p-6
        pixel-border
        ${className}
      `}
      style={{
        background: `
          linear-gradient(135deg, hsl(var(--wood-medium)) 0%, hsl(var(--wood-dark)) 100%)
        `
      }}
    >
      {/* Inner border effect */}
      <div 
        className="absolute inset-2 pointer-events-none"
        style={{
          boxShadow: `
            inset 2px 2px 0 0 hsl(var(--wood-light) / 0.3),
            inset -2px -2px 0 0 hsl(var(--wood-dark) / 0.5)
          `
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
});

PixelCard.displayName = "PixelCard";
