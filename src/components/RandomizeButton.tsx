import Lottie from "lottie-react";
import diceAnimation from "@/assets/dice-roll.json";

interface RandomizeButtonProps {
  onClick: () => void;
  isRolling: boolean;
}

const DiceIcon = ({ isRolling }: { isRolling: boolean }) => {
  return (
    <div className="w-8 h-8">
      <Lottie
        animationData={diceAnimation}
        loop={isRolling}
        autoplay={isRolling}
        style={{ width: '100%', height: '100%' }}
      />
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
        <DiceIcon isRolling={isRolling} />
        <span>{isRolling ? 'Rolling...' : 'Roll Character'}</span>
        <DiceIcon isRolling={isRolling} />
      </span>
    </button>
  );
};
