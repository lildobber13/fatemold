import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useEffect, useRef } from "react";

interface RandomizeButtonProps {
  onClick: () => void;
  isRolling: boolean;
}

export const RandomizeButton = ({ onClick, isRolling }: RandomizeButtonProps) => {
  const dotLottieRef1 = useRef<any>(null);
  const dotLottieRef2 = useRef<any>(null);

  useEffect(() => {
    if (isRolling) {
      dotLottieRef1.current?.play();
      dotLottieRef2.current?.play();
    } else {
      dotLottieRef1.current?.stop();
      dotLottieRef2.current?.stop();
    }
  }, [isRolling]);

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
        <div className="w-10 h-10">
          <DotLottieReact
            src="/animations/dice.lottie"
            loop
            dotLottieRefCallback={(ref) => { dotLottieRef1.current = ref; }}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
        <span>{isRolling ? 'Rolling...' : 'Roll Character'}</span>
        <div className="w-10 h-10">
          <DotLottieReact
            src="/animations/dice.lottie"
            loop
            dotLottieRefCallback={(ref) => { dotLottieRef2.current = ref; }}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </span>
    </button>
  );
};
