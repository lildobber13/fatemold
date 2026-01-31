interface RandomizeButtonProps {
  onClick: () => void;
  isRolling: boolean;
}

const PixelCharacter = ({ isRolling }: { isRolling: boolean }) => {
  return (
    <div className={`relative w-6 h-6 ${isRolling ? 'animate-spin' : ''}`} style={{ animationDuration: '0.3s' }}>
      {/* Simple pixel art character that rolls */}
      <svg viewBox="0 0 16 16" className="w-full h-full" style={{ imageRendering: 'pixelated' }}>
        {/* Body */}
        <rect x="6" y="4" width="4" height="6" fill="currentColor" />
        {/* Head */}
        <rect x="5" y="1" width="6" height="4" fill="currentColor" />
        {/* Arms */}
        <rect x="3" y="5" width="3" height="2" fill="currentColor" />
        <rect x="10" y="5" width="3" height="2" fill="currentColor" />
        {/* Legs */}
        <rect x="6" y="10" width="2" height="4" fill="currentColor" />
        <rect x="8" y="10" width="2" height="4" fill="currentColor" />
      </svg>
    </div>
  );
};

export const RandomizeButton = ({ onClick, isRolling }: RandomizeButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={isRolling}
      className={`
        w-full py-4 px-6
        bg-gradient-to-b from-fire-medium to-fire-dark
        text-primary-foreground text-xs uppercase tracking-widest
        pixel-border
        transition-all duration-200
        hover:from-fire-bright hover:to-fire-medium
        hover:shadow-[0_0_30px_hsl(var(--fire-glow)/0.5)]
        active:translate-y-1
        disabled:opacity-50 disabled:cursor-not-allowed
      `}
    >
      <span className="inline-flex items-center justify-center gap-3">
        <PixelCharacter isRolling={isRolling} />
        <span>{isRolling ? 'Rolling...' : 'Roll Character'}</span>
        <PixelCharacter isRolling={isRolling} />
      </span>
    </button>
  );
};
