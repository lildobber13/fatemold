import { useState, useEffect, memo } from "react";
import { type GameClass, type GameData, type CharacterDetails } from "@/data/gameData";
import { type ClassEquipment, getEquipmentLabel } from "@/data/classEquipment";
import { FireText } from "./FireText";

interface CharacterCardProps {
  character: {
    name: string;
    gameClass: GameClass;
    details?: CharacterDetails;
    equipment?: ClassEquipment;
  } | null;
  game: GameData;
  isRolling: boolean;
}

const DetailItem = memo(({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between items-center py-1 border-b border-wood-dark/30 last:border-0 gap-2">
    <span className="text-[8px] text-parchment-dark uppercase tracking-wider shrink-0">{label}</span>
    <span className="text-[9px] text-parchment text-right truncate">{value}</span>
  </div>
));
DetailItem.displayName = "DetailItem";

export const CharacterCard = ({ character, game, isRolling }: CharacterCardProps) => {
  // Hooks MUST be called before any early return
  const [animationKey, setAnimationKey] = useState(0);
  const [prevCharName, setPrevCharName] = useState<string | null>(null);

  useEffect(() => {
    if (character && character.name !== prevCharName) {
      setAnimationKey(prev => prev + 1);
      setPrevCharName(character.name);
    }
  }, [character, prevCharName]);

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
    <div className={`space-y-4 ${isRolling ? 'opacity-50' : 'opacity-100'} transition-opacity duration-200`}>
      {/* Character Name */}
      <div className="text-center border-b border-wood-light pb-3">
        <p className="text-[8px] text-parchment-dark uppercase tracking-widest mb-1">
          {game.name}
        </p>
        <h2 className="text-base text-fire-bright">
          <FireText 
            key={`name-${animationKey}`}
            text={character.name} 
            isAnimating={!isRolling}
            delayMs={0}
          />
        </h2>
      </div>

      {/* Class */}
      <div className="text-center pb-2">
        <p className="text-[8px] text-parchment-dark uppercase tracking-wider mb-1">
          Class
        </p>
        <p className="text-sm text-parchment">
          <FireText 
            key={`class-${animationKey}`}
            text={character.gameClass.name} 
            isAnimating={!isRolling}
            delayMs={200}
          />
        </p>
      </div>

      {/* Preferred Weapon/Magic */}
      {character.equipment && (
        <div className="text-center pb-2">
          <p className="text-[8px] text-parchment-dark uppercase tracking-wider mb-1">
            {getEquipmentLabel(character.equipment.weaponType)}
          </p>
          <p className="text-xs text-fire-medium">
            <FireText 
              key={`weapon-${animationKey}`}
              text={character.equipment.weapon} 
              isAnimating={!isRolling}
              delayMs={400}
            />
          </p>
        </div>
      )}

      {/* Starting Item */}
      {character.equipment?.startingItem && (
        <div className="text-center pb-2 border-b border-wood-light">
          <p className="text-[8px] text-parchment-dark uppercase tracking-wider mb-1">
            Starting Item
          </p>
          <p className="text-xs text-parchment">
            <FireText 
              key={`item-${animationKey}`}
              text={character.equipment.startingItem} 
              isAnimating={!isRolling}
              delayMs={600}
            />
          </p>
        </div>
      )}

      {/* Character Details */}
      {character.details && (
        <div className="bg-wood-dark/30 p-4 pixel-border-inset">
          <p className="text-[8px] text-fire-medium uppercase tracking-widest mb-3 text-center">
            Appearance
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            <DetailItem label="Gender" value={character.details.gender} />
            <DetailItem label="Build" value={character.details.build} />
            <DetailItem label="Age" value={character.details.age} />
            <DetailItem label="Eyes" value={character.details.eyeColor} />
            <DetailItem label="Hair" value={character.details.hairColor} />
            <DetailItem label="Style" value={character.details.hairStyle} />
          </div>
        </div>
      )}
    </div>
  );
};
