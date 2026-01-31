// Preferred weapons and magic types for each class by game

export interface ClassEquipment {
  weapon: string;
  weaponType: 'melee' | 'ranged' | 'magic' | 'hybrid';
}

export const classEquipment: Record<string, Record<string, ClassEquipment>> = {
  demonsSouls: {
    "Soldier": { weapon: "Sword & Shield", weaponType: "melee" },
    "Knight": { weapon: "Greatsword", weaponType: "melee" },
    "Hunter": { weapon: "Bow", weaponType: "ranged" },
    "Priest": { weapon: "Miracles", weaponType: "magic" },
    "Magician": { weapon: "Sorcery", weaponType: "magic" },
    "Wanderer": { weapon: "Curved Sword", weaponType: "melee" },
    "Barbarian": { weapon: "Greataxe", weaponType: "melee" },
    "Thief": { weapon: "Dagger", weaponType: "melee" },
    "Temple Knight": { weapon: "Halberd", weaponType: "melee" },
    "Royalty": { weapon: "Sorcery", weaponType: "magic" },
  },
  darkSouls1: {
    "Warrior": { weapon: "Straight Sword", weaponType: "melee" },
    "Knight": { weapon: "Greatsword", weaponType: "melee" },
    "Wanderer": { weapon: "Curved Sword", weaponType: "melee" },
    "Thief": { weapon: "Dagger", weaponType: "melee" },
    "Bandit": { weapon: "Axe", weaponType: "melee" },
    "Hunter": { weapon: "Bow", weaponType: "ranged" },
    "Sorcerer": { weapon: "Sorcery", weaponType: "magic" },
    "Pyromancer": { weapon: "Pyromancy", weaponType: "magic" },
    "Cleric": { weapon: "Miracles", weaponType: "magic" },
    "Deprived": { weapon: "Club", weaponType: "melee" },
  },
  darkSouls2: {
    "Warrior": { weapon: "Greatsword", weaponType: "melee" },
    "Knight": { weapon: "Sword & Shield", weaponType: "melee" },
    "Swordsman": { weapon: "Dual Blades", weaponType: "melee" },
    "Bandit": { weapon: "Axe & Bow", weaponType: "hybrid" },
    "Cleric": { weapon: "Miracles", weaponType: "magic" },
    "Sorcerer": { weapon: "Sorcery", weaponType: "magic" },
    "Explorer": { weapon: "Dagger", weaponType: "melee" },
    "Deprived": { weapon: "Fists", weaponType: "melee" },
  },
  darkSouls3: {
    "Knight": { weapon: "Sword & Shield", weaponType: "melee" },
    "Mercenary": { weapon: "Dual Blades", weaponType: "melee" },
    "Warrior": { weapon: "Axe", weaponType: "melee" },
    "Herald": { weapon: "Spear & Miracles", weaponType: "hybrid" },
    "Thief": { weapon: "Dagger & Bow", weaponType: "hybrid" },
    "Assassin": { weapon: "Thrusting Sword & Sorcery", weaponType: "hybrid" },
    "Sorcerer": { weapon: "Sorcery", weaponType: "magic" },
    "Pyromancer": { weapon: "Pyromancy", weaponType: "magic" },
    "Cleric": { weapon: "Miracles", weaponType: "magic" },
    "Deprived": { weapon: "Club", weaponType: "melee" },
  },
  bloodborne: {
    "Milquetoast": { weapon: "Trick Weapon", weaponType: "melee" },
    "Lone Survivor": { weapon: "Axe", weaponType: "melee" },
    "Troubled Childhood": { weapon: "Cane", weaponType: "melee" },
    "Violent Past": { weapon: "Saw Blade", weaponType: "melee" },
    "Professional": { weapon: "Cane", weaponType: "melee" },
    "Military Veteran": { weapon: "Axe", weaponType: "melee" },
    "Noble Scion": { weapon: "Rapier", weaponType: "melee" },
    "Cruel Fate": { weapon: "Arcane", weaponType: "magic" },
    "Waste of Skin": { weapon: "Fists", weaponType: "melee" },
  },
  eldenRing: {
    "Vagabond": { weapon: "Sword & Shield", weaponType: "melee" },
    "Warrior": { weapon: "Dual Blades", weaponType: "melee" },
    "Hero": { weapon: "Greataxe", weaponType: "melee" },
    "Bandit": { weapon: "Dagger & Bow", weaponType: "hybrid" },
    "Astrologer": { weapon: "Sorcery", weaponType: "magic" },
    "Prophet": { weapon: "Incantations", weaponType: "magic" },
    "Samurai": { weapon: "Katana & Bow", weaponType: "hybrid" },
    "Prisoner": { weapon: "Thrusting Sword & Sorcery", weaponType: "hybrid" },
    "Confessor": { weapon: "Sword & Incantations", weaponType: "hybrid" },
    "Wretch": { weapon: "Club", weaponType: "melee" },
  },
};

export const getClassEquipment = (gameKey: string, className: string): ClassEquipment => {
  const gameEquipment = classEquipment[gameKey];
  if (gameEquipment && gameEquipment[className]) {
    return gameEquipment[className];
  }
  // Fallback
  return { weapon: "Fists", weaponType: "melee" };
};

// Get display label based on weapon type
export const getEquipmentLabel = (weaponType: 'melee' | 'ranged' | 'magic' | 'hybrid'): string => {
  switch (weaponType) {
    case 'magic':
      return 'Preferred Magic';
    case 'hybrid':
      return 'Preferred Armament';
    case 'ranged':
      return 'Preferred Weapon';
    default:
      return 'Preferred Weapon';
  }
};
