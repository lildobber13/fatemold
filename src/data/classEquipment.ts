// Preferred weapons and magic types for each class by game

export interface ClassEquipment {
  weapon: string;
  weaponType: 'melee' | 'ranged' | 'magic' | 'hybrid';
}

export const classEquipment: Record<string, Record<string, ClassEquipment>> = {
  demonsSouls: {
    "Soldier": { weapon: "Longsword", weaponType: "melee" },
    "Knight": { weapon: "Broadsword & Shield", weaponType: "melee" },
    "Hunter": { weapon: "Longbow", weaponType: "ranged" },
    "Priest": { weapon: "Mace & Talisman", weaponType: "hybrid" },
    "Magician": { weapon: "Soul Arrow", weaponType: "magic" },
    "Wanderer": { weapon: "Falchion", weaponType: "melee" },
    "Barbarian": { weapon: "Battle Axe", weaponType: "melee" },
    "Thief": { weapon: "Dagger", weaponType: "melee" },
    "Temple Knight": { weapon: "Halberd", weaponType: "melee" },
    "Royalty": { weapon: "Soul Ray", weaponType: "magic" },
  },
  darkSouls1: {
    "Warrior": { weapon: "Longsword", weaponType: "melee" },
    "Knight": { weapon: "Broadsword & Shield", weaponType: "melee" },
    "Wanderer": { weapon: "Scimitar", weaponType: "melee" },
    "Thief": { weapon: "Bandit's Knife", weaponType: "melee" },
    "Bandit": { weapon: "Battle Axe", weaponType: "melee" },
    "Hunter": { weapon: "Shortbow", weaponType: "ranged" },
    "Sorcerer": { weapon: "Soul Arrow", weaponType: "magic" },
    "Pyromancer": { weapon: "Fireball", weaponType: "magic" },
    "Cleric": { weapon: "Heal & Mace", weaponType: "hybrid" },
    "Deprived": { weapon: "Club", weaponType: "melee" },
  },
  darkSouls2: {
    "Warrior": { weapon: "Broadsword", weaponType: "melee" },
    "Knight": { weapon: "Longsword & Shield", weaponType: "melee" },
    "Swordsman": { weapon: "Dual Scimitars", weaponType: "melee" },
    "Bandit": { weapon: "Hand Axe & Shortbow", weaponType: "hybrid" },
    "Cleric": { weapon: "Lightning Spear", weaponType: "magic" },
    "Sorcerer": { weapon: "Soul Arrow", weaponType: "magic" },
    "Explorer": { weapon: "Dagger", weaponType: "melee" },
    "Deprived": { weapon: "Handmaid's Ladle", weaponType: "melee" },
  },
  darkSouls3: {
    "Knight": { weapon: "Longsword & Shield", weaponType: "melee" },
    "Mercenary": { weapon: "Sellsword Twinblades", weaponType: "melee" },
    "Warrior": { weapon: "Battle Axe", weaponType: "melee" },
    "Herald": { weapon: "Spear & Heal", weaponType: "hybrid" },
    "Thief": { weapon: "Dagger & Shortbow", weaponType: "hybrid" },
    "Assassin": { weapon: "Estoc & Spook", weaponType: "hybrid" },
    "Sorcerer": { weapon: "Soul Arrow", weaponType: "magic" },
    "Pyromancer": { weapon: "Fireball", weaponType: "magic" },
    "Cleric": { weapon: "Force & Mace", weaponType: "hybrid" },
    "Deprived": { weapon: "Club", weaponType: "melee" },
  },
  bloodborne: {
    "Milquetoast": { weapon: "Saw Cleaver", weaponType: "melee" },
    "Lone Survivor": { weapon: "Hunter Axe", weaponType: "melee" },
    "Troubled Childhood": { weapon: "Threaded Cane", weaponType: "melee" },
    "Violent Past": { weapon: "Saw Cleaver", weaponType: "melee" },
    "Professional": { weapon: "Threaded Cane", weaponType: "melee" },
    "Military Veteran": { weapon: "Hunter Axe", weaponType: "melee" },
    "Noble Scion": { weapon: "Threaded Cane", weaponType: "melee" },
    "Cruel Fate": { weapon: "Saw Cleaver & Arcane", weaponType: "hybrid" },
    "Waste of Skin": { weapon: "Bare Fists", weaponType: "melee" },
  },
  eldenRing: {
    "Vagabond": { weapon: "Longsword & Halberd", weaponType: "melee" },
    "Warrior": { weapon: "Dual Scimitars", weaponType: "melee" },
    "Hero": { weapon: "Battle Axe", weaponType: "melee" },
    "Bandit": { weapon: "Shortbow & Knife", weaponType: "hybrid" },
    "Astrologer": { weapon: "Glintstone Pebble", weaponType: "magic" },
    "Prophet": { weapon: "Catch Flame & Heal", weaponType: "magic" },
    "Samurai": { weapon: "Uchigatana & Longbow", weaponType: "hybrid" },
    "Prisoner": { weapon: "Estoc & Magic Glintblade", weaponType: "hybrid" },
    "Confessor": { weapon: "Broadsword & Urgent Heal", weaponType: "hybrid" },
    "Wretch": { weapon: "Club", weaponType: "melee" },
  },
};

export const getClassEquipment = (gameKey: string, className: string): ClassEquipment => {
  const gameEquipment = classEquipment[gameKey];
  if (gameEquipment && gameEquipment[className]) {
    return gameEquipment[className];
  }
  // Fallback
  return { weapon: "Bare Fists", weaponType: "melee" };
};

// Get display label based on weapon type
export const getEquipmentLabel = (weaponType: 'melee' | 'ranged' | 'magic' | 'hybrid'): string => {
  switch (weaponType) {
    case 'magic':
      return 'Preferred Magic';
    case 'hybrid':
      return 'Preferred Armament';
    default:
      return 'Preferred Weapon';
  }
};
