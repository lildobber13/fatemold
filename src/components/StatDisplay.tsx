import { GameStats } from "@/data/gameData";

interface StatDisplayProps {
  statNames: string[];
  stats: GameStats;
}

export const StatDisplay = ({ statNames, stats }: StatDisplayProps) => {
  const maxStat = Math.max(...Object.values(stats));

  return (
    <div className="space-y-2">
      <h3 className="text-xs text-parchment-dark uppercase tracking-wider mb-4">
        Stats
      </h3>
      <div className="grid gap-2">
        {statNames.map((statName) => {
          const value = stats[statName] || 0;
          const percentage = (value / maxStat) * 100;
          
          return (
            <div key={statName} className="flex items-center gap-3">
              <span className="text-[10px] text-parchment w-24 truncate">
                {statName.substring(0, 3).toUpperCase()}
              </span>
              <div className="flex-1 h-3 bg-wood-dark pixel-border-inset relative overflow-hidden">
                <div 
                  className="absolute inset-y-0 left-0 transition-all duration-500"
                  style={{
                    width: `${percentage}%`,
                    background: `linear-gradient(90deg, hsl(var(--fire-dark)) 0%, hsl(var(--fire-medium)) 50%, hsl(var(--fire-bright)) 100%)`
                  }}
                />
              </div>
              <span className="text-[10px] text-fire-bright w-6 text-right font-bold">
                {value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
