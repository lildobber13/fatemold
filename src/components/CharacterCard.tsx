import { GameClass, GameData } from "@/data/gameData";
import { StatDisplay } from "./StatDisplay";

interface CharacterCardProps {
  character: {
    name: string;
    gameClass: GameClass;
  } | null;
  game: GameData;
  isRolling: boolean;
}

export const CharacterCard = ({ character, game, isRolling }: CharacterCardProps) => {
  if (!character) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4 opacity-50">⚔</div>
        <p className="text-parchment-dark text-xs">
          Roll the dice to create thy character...
        </p>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${isRolling ? 'opacity-50' : 'opacity-100'} transition-opacity duration-200`}>
      {/* Character Name */}
      <div className="text-center border-b border-wood-light pb-4">
        <p className="text-[10px] text-parchment-dark uppercase tracking-widest mb-2">
          {game.name}
        </p>
        <h2 className="text-lg text-fire-bright animate-pulse-ember">
          {character.name}
        </h2>
      </div>

      {/* Class */}
      <div className="text-center">
        <p className="text-[10px] text-parchment-dark uppercase tracking-wider mb-1">
          Class
        </p>
        <p className="text-sm text-parchment">
          {character.gameClass.name}
        </p>
      </div>

      {/* Stats */}
      <StatDisplay 
        statNames={game.statNames} 
        stats={character.gameClass.stats} 
      />
    </div>
  );
};
