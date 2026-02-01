import { useState, useCallback, useEffect, useRef } from "react";
import {
  gamesData,
  generateRandomName,
  getRandomClass,
  generateRandomDetails,
  type GameClass,
  type CharacterDetails,
} from "@/data/gameData";
import { getRandomClassEquipment, type ClassEquipment } from "@/data/classEquipment";
import { PixelCard } from "./PixelCard";
import { GameSelector } from "./GameSelector";
import { CharacterCard } from "./CharacterCard";
import { RandomizeButton } from "./RandomizeButton";
import { ShareButton } from "./ShareButton";

interface GeneratedCharacter {
  name: string;
  gameClass: GameClass;
  details: CharacterDetails;
  equipment: ClassEquipment;
}

interface CharacterRandomizerProps {
  onRollingChange?: (isRolling: boolean) => void;
}

export const CharacterRandomizer = ({ onRollingChange }: CharacterRandomizerProps) => {
  const [selectedGame, setSelectedGame] = useState<string>("demonsSouls");
  const [character, setCharacter] = useState<GeneratedCharacter | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const characterCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onRollingChange?.(isRolling);
  }, [isRolling, onRollingChange]);

  const game = gamesData[selectedGame];

  const handleRandomize = useCallback(() => {
    setIsRolling(true);
    
    // Simulate dice roll animation
    setTimeout(() => {
      const randomClass = getRandomClass(game);
      const details = generateRandomDetails();
      const newCharacter: GeneratedCharacter = {
        name: generateRandomName(details.gender),
        gameClass: randomClass,
        details: details,
        equipment: getRandomClassEquipment(selectedGame, randomClass.name),
      };
      setCharacter(newCharacter);
      setIsRolling(false);
    }, 500);
  }, [game]);

  const handleGameChange = (gameKey: string) => {
    setSelectedGame(gameKey);
    setCharacter(null);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 
          className="text-3xl md:text-4xl text-fire-bright mb-3 leading-relaxed tracking-wider"
          style={{ 
            fontFamily: '"Cinzel Decorative", serif',
            textShadow: '0 0 20px hsl(28, 100%, 50%), 0 0 40px hsl(20, 90%, 40%), 0 2px 4px hsl(0, 0%, 0%)'
          }}
        >
          Fatemold
        </h1>
        <h2 className="text-[8px] text-parchment-dark uppercase tracking-widest">
          Souls Character Randomizer
        </h2>
        <div className="mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-fire-medium to-transparent" />
      </div>

      {/* Game Selector Card */}
      <PixelCard>
        <GameSelector 
          selectedGame={selectedGame} 
          onSelectGame={handleGameChange} 
        />
      </PixelCard>

      {/* Randomize Button */}
      <RandomizeButton 
        onClick={handleRandomize} 
        isRolling={isRolling} 
      />

      {/* Character Display Card */}
      <div ref={characterCardRef}>
        <PixelCard className="min-h-[300px]">
          <CharacterCard 
            character={character} 
            game={game}
            isRolling={isRolling}
          />
        </PixelCard>
      </div>

      {/* Share Buttons - always render when character exists to prevent layout shift */}
      {character && (
        <ShareButton
          gameName={game.name}
          character={character}
          characterName={character.name}
          className={isRolling ? "opacity-40 pointer-events-none" : "animate-fade-in"}
        />
      )}

      {/* Footer */}
      <p className="text-center text-[8px] text-white uppercase tracking-widest">
        built by Zach
      </p>
    </div>
  );
};
