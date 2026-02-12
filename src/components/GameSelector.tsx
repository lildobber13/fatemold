import { memo } from "react";
import { gamesData } from "@/data/gameData";

interface GameSelectorProps {
  selectedGame: string;
  onSelectGame: (gameKey: string) => void;
}

export const GameSelector = memo(({ selectedGame, onSelectGame }: GameSelectorProps) => {
  return (
    <div className="relative">
      <label className="block text-xs text-parchment-dark mb-3 uppercase tracking-wider">
        Choose Thy Game
      </label>
      <div className="relative">
        <select
          value={selectedGame}
          onChange={(e) => onSelectGame(e.target.value)}
          className="
            w-full appearance-none
            bg-wood-dark text-parchment
            px-4 py-3 text-xs
            pixel-border-inset
            cursor-pointer
            focus:outline-none focus:ring-2 focus:ring-fire-medium
            transition-all duration-200
            hover:bg-wood-medium
          "
        >
          {Object.entries(gamesData).map(([key, game]) => (
            <option key={key} value={key} className="bg-wood-dark">
              {game.name}
            </option>
          ))}
        </select>
        
        {/* Custom dropdown arrow */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <div 
            className="w-0 h-0"
            style={{
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '8px solid hsl(var(--parchment))'
            }}
          />
        </div>
      </div>
    </div>
  );
});

GameSelector.displayName = "GameSelector";
