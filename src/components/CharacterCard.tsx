import { type GameClass, type GameData, type CharacterDetails } from "@/data/gameData";
import { type ClassEquipment, getEquipmentLabel } from "@/data/classEquipment";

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

const DetailItem = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between items-center py-1 border-b border-wood-dark/30 last:border-0 gap-2">
    <span className="text-[8px] text-parchment-dark uppercase tracking-wider shrink-0">{label}</span>
    <span className="text-[9px] text-parchment text-right truncate">{value}</span>
  </div>
);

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
    <div className={`space-y-4 ${isRolling ? 'opacity-50' : 'opacity-100'} transition-opacity duration-200`}>
      {/* Character Name */}
      <div className="text-center border-b border-wood-light pb-3">
        <p className="text-[8px] text-parchment-dark uppercase tracking-widest mb-1">
          {game.name}
        </p>
        <h2 className="text-base text-fire-bright animate-pulse-ember">
          {character.name}
        </h2>
      </div>

      {/* Class */}
      <div className="text-center pb-2">
        <p className="text-[8px] text-parchment-dark uppercase tracking-wider mb-1">
          Class
        </p>
        <p className="text-sm text-parchment">
          {character.gameClass.name}
        </p>
      </div>

      {/* Preferred Weapon/Magic */}
      {character.equipment && (
        <div className="text-center pb-2">
          <p className="text-[8px] text-parchment-dark uppercase tracking-wider mb-1">
            {getEquipmentLabel(character.equipment.weaponType)}
          </p>
          <p className="text-xs text-fire-medium">
            {character.equipment.weapon}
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
            {character.equipment.startingItem}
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
