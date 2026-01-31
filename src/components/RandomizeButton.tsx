interface RandomizeButtonProps {
  onClick: () => void;
  isRolling: boolean;
}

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
        ${isRolling ? 'animate-pulse' : ''}
      `}
    >
      <span className={`inline-flex items-center gap-3 ${isRolling ? 'animate-dice-roll' : ''}`}>
        <span className="text-lg">🎲</span>
        <span>{isRolling ? 'Rolling...' : 'Roll Character'}</span>
        <span className="text-lg">🎲</span>
      </span>
    </button>
  );
};
