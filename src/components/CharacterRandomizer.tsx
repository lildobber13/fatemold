import { useState, useCallback, useEffect, useRef } from "react";
import fatemoldLogo from "@/assets/fatemold-logo.png";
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
import { LogoGlow } from "./LogoGlow";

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
      <div className="text-center mb-8 relative">
        {/* Flame glow behind logo */}
        <div className="absolute inset-0 -inset-x-8 -top-4 -bottom-8">
          <LogoGlow />
        </div>
        
        <img 
          src={fatemoldLogo} 
          alt="Fatemold" 
          className="relative z-10 w-full mx-auto mb-1 drop-shadow-lg"
          style={{ imageRendering: 'pixelated' }}
        />
        <h2 className="relative z-10 text-[8px] text-white uppercase tracking-widest">
          Souls Character Randomizer
        </h2>
        <div className="relative z-10 mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-fire-medium to-transparent" />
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
