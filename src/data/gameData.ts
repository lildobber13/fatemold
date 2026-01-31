export interface GameStats {
  [key: string]: number;
}

export interface GameClass {
  name: string;
  stats: GameStats;
}

export interface CharacterDetails {
  gender: string;
  hairColor: string;
  hairStyle: string;
  eyeColor: string;
  age: string;
  build: string;
}

export interface GameData {
  name: string;
  shortName: string;
  classes: GameClass[];
  statNames: string[];
  namePrefix: string[];
  nameSuffix: string[];
}

// Character customization options
export const genders = ["Male", "Female"];

export const hairColors = [
  "Raven Black", "Ash Grey", "Silver White", "Auburn", "Copper Red", 
  "Golden Blonde", "Chestnut Brown", "Midnight Blue", "Blood Red", "Bald"
];

export const hairStyles = [
  "Short Cropped", "Long Flowing", "Braided", "Shaved Sides", "Ponytail",
  "Messy Wild", "Slicked Back", "Topknot", "Shoulder Length", "Bald"
];

export const eyeColors = [
  "Steel Grey", "Ocean Blue", "Forest Green", "Amber Gold", "Dark Brown",
  "Pale White", "Blood Red", "Violet Purple", "Heterochromia", "Milky Blind"
];

export const ages = [
  "Young", "Middle-Aged", "Weathered", "Elder", "Ageless"
];

export const builds = [
  "Slender", "Average", "Athletic", "Muscular", "Burly", "Gaunt"
];

export const generateRandomDetails = (): CharacterDetails => {
  return {
    gender: genders[Math.floor(Math.random() * genders.length)],
    hairColor: hairColors[Math.floor(Math.random() * hairColors.length)],
    hairStyle: hairStyles[Math.floor(Math.random() * hairStyles.length)],
    eyeColor: eyeColors[Math.floor(Math.random() * eyeColors.length)],
    age: ages[Math.floor(Math.random() * ages.length)],
    build: builds[Math.floor(Math.random() * builds.length)],
  };
};

export const gamesData: Record<string, GameData> = {
  demonsSouls: {
    name: "Demon's Souls",
    shortName: "DeS",
    statNames: ["Vitality", "Intelligence", "Endurance", "Strength", "Dexterity", "Magic", "Faith", "Luck"],
    classes: [
      { name: "Soldier", stats: { Vitality: 12, Intelligence: 9, Endurance: 12, Strength: 14, Dexterity: 10, Magic: 8, Faith: 10, Luck: 7 } },
      { name: "Knight", stats: { Vitality: 11, Intelligence: 11, Endurance: 11, Strength: 11, Dexterity: 11, Magic: 11, Faith: 11, Luck: 7 } },
      { name: "Hunter", stats: { Vitality: 10, Intelligence: 10, Endurance: 11, Strength: 10, Dexterity: 14, Magic: 8, Faith: 8, Luck: 12 } },
      { name: "Priest", stats: { Vitality: 11, Intelligence: 8, Endurance: 10, Strength: 12, Dexterity: 9, Magic: 8, Faith: 14, Luck: 8 } },
      { name: "Magician", stats: { Vitality: 9, Intelligence: 14, Endurance: 10, Strength: 9, Dexterity: 10, Magic: 14, Faith: 8, Luck: 8 } },
      { name: "Wanderer", stats: { Vitality: 10, Intelligence: 10, Endurance: 10, Strength: 10, Dexterity: 10, Magic: 10, Faith: 10, Luck: 10 } },
      { name: "Barbarian", stats: { Vitality: 15, Intelligence: 7, Endurance: 14, Strength: 15, Dexterity: 9, Magic: 6, Faith: 6, Luck: 8 } },
      { name: "Thief", stats: { Vitality: 9, Intelligence: 10, Endurance: 10, Strength: 9, Dexterity: 14, Magic: 10, Faith: 8, Luck: 15 } },
      { name: "Temple Knight", stats: { Vitality: 12, Intelligence: 8, Endurance: 13, Strength: 14, Dexterity: 10, Magic: 8, Faith: 13, Luck: 7 } },
      { name: "Royalty", stats: { Vitality: 8, Intelligence: 13, Endurance: 8, Strength: 9, Dexterity: 12, Magic: 13, Faith: 12, Luck: 7 } },
    ],
    namePrefix: ["Aldric", "Theron", "Vaelric", "Morgath", "Seraphel", "Kaelon", "Drusilla", "Vexara", "Isolde", "Grimwald"],
    nameSuffix: ["Blackthorn", "Ashford", "Ravencrest", "Ironvale", "Shadowmere", "Duskhollow", "Stormwind", "Nightshade", "Emberheart", "Wolfsbane"],
  },
  darkSouls1: {
    name: "Dark Souls",
    shortName: "DS1",
    statNames: ["Vitality", "Attunement", "Endurance", "Strength", "Dexterity", "Resistance", "Intelligence", "Faith"],
    classes: [
      { name: "Warrior", stats: { Vitality: 11, Attunement: 8, Endurance: 12, Strength: 13, Dexterity: 13, Resistance: 11, Intelligence: 9, Faith: 9 } },
      { name: "Knight", stats: { Vitality: 14, Attunement: 10, Endurance: 10, Strength: 11, Dexterity: 11, Resistance: 10, Intelligence: 9, Faith: 11 } },
      { name: "Wanderer", stats: { Vitality: 10, Attunement: 11, Endurance: 10, Strength: 10, Dexterity: 14, Resistance: 12, Intelligence: 11, Faith: 8 } },
      { name: "Thief", stats: { Vitality: 9, Attunement: 11, Endurance: 9, Strength: 9, Dexterity: 15, Resistance: 10, Intelligence: 12, Faith: 11 } },
      { name: "Bandit", stats: { Vitality: 12, Attunement: 8, Endurance: 14, Strength: 14, Dexterity: 9, Resistance: 11, Intelligence: 8, Faith: 10 } },
      { name: "Hunter", stats: { Vitality: 11, Attunement: 9, Endurance: 11, Strength: 12, Dexterity: 14, Resistance: 11, Intelligence: 9, Faith: 9 } },
      { name: "Sorcerer", stats: { Vitality: 8, Attunement: 15, Endurance: 8, Strength: 9, Dexterity: 11, Resistance: 8, Intelligence: 15, Faith: 8 } },
      { name: "Pyromancer", stats: { Vitality: 10, Attunement: 12, Endurance: 11, Strength: 12, Dexterity: 9, Resistance: 12, Intelligence: 10, Faith: 8 } },
      { name: "Cleric", stats: { Vitality: 11, Attunement: 11, Endurance: 9, Strength: 12, Dexterity: 8, Resistance: 11, Intelligence: 8, Faith: 14 } },
      { name: "Deprived", stats: { Vitality: 11, Attunement: 11, Endurance: 11, Strength: 11, Dexterity: 11, Resistance: 11, Intelligence: 11, Faith: 11 } },
    ],
    namePrefix: ["Roderic", "Gwyndolin", "Artorias", "Ornstein", "Ciaran", "Velka", "Quelana", "Mildred", "Beatrix", "Solaire"],
    nameSuffix: ["of Astora", "the Undying", "Darkwraith", "of Catarina", "the Sunless", "Firekeeper", "of Thorolund", "the Hollow", "Sunbro", "of Vinheim"],
  },
  darkSouls2: {
    name: "Dark Souls II",
    shortName: "DS2",
    statNames: ["Vigor", "Endurance", "Vitality", "Attunement", "Strength", "Dexterity", "Adaptability", "Intelligence", "Faith"],
    classes: [
      { name: "Warrior", stats: { Vigor: 7, Endurance: 6, Vitality: 6, Attunement: 5, Strength: 15, Dexterity: 11, Adaptability: 5, Intelligence: 5, Faith: 5 } },
      { name: "Knight", stats: { Vigor: 12, Endurance: 6, Vitality: 7, Attunement: 4, Strength: 11, Dexterity: 8, Adaptability: 9, Intelligence: 3, Faith: 6 } },
      { name: "Swordsman", stats: { Vigor: 4, Endurance: 8, Vitality: 4, Attunement: 6, Strength: 9, Dexterity: 16, Adaptability: 6, Intelligence: 7, Faith: 5 } },
      { name: "Bandit", stats: { Vigor: 9, Endurance: 7, Vitality: 11, Attunement: 2, Strength: 14, Dexterity: 14, Adaptability: 3, Intelligence: 1, Faith: 8 } },
      { name: "Cleric", stats: { Vigor: 10, Endurance: 3, Vitality: 8, Attunement: 10, Strength: 11, Dexterity: 5, Adaptability: 4, Intelligence: 4, Faith: 12 } },
      { name: "Sorcerer", stats: { Vigor: 5, Endurance: 6, Vitality: 5, Attunement: 12, Strength: 3, Dexterity: 7, Adaptability: 8, Intelligence: 14, Faith: 4 } },
      { name: "Explorer", stats: { Vigor: 7, Endurance: 6, Vitality: 9, Attunement: 7, Strength: 6, Dexterity: 6, Adaptability: 12, Intelligence: 5, Faith: 5 } },
      { name: "Deprived", stats: { Vigor: 6, Endurance: 6, Vitality: 6, Attunement: 6, Strength: 6, Dexterity: 6, Adaptability: 6, Intelligence: 6, Faith: 6 } },
    ],
    namePrefix: ["Lucatiel", "Benhart", "Vendrick", "Nashandra", "Alsanna", "Raime", "Velstadt", "Gavlan", "Carhillion", "Felkin"],
    nameSuffix: ["of Mirrah", "the Exiled", "of Jugo", "Ivory King", "of Eleum", "the Fume", "the Royal", "Wheelmaster", "of Lanafir", "the Outcast"],
  },
  darkSouls3: {
    name: "Dark Souls III",
    shortName: "DS3",
    statNames: ["Vigor", "Attunement", "Endurance", "Vitality", "Strength", "Dexterity", "Intelligence", "Faith", "Luck"],
    classes: [
      { name: "Knight", stats: { Vigor: 12, Attunement: 10, Endurance: 11, Vitality: 15, Strength: 13, Dexterity: 12, Intelligence: 9, Faith: 9, Luck: 7 } },
      { name: "Mercenary", stats: { Vigor: 11, Attunement: 12, Endurance: 11, Vitality: 10, Strength: 10, Dexterity: 16, Intelligence: 10, Faith: 8, Luck: 9 } },
      { name: "Warrior", stats: { Vigor: 14, Attunement: 6, Endurance: 12, Vitality: 11, Strength: 16, Dexterity: 9, Intelligence: 8, Faith: 9, Luck: 11 } },
      { name: "Herald", stats: { Vigor: 12, Attunement: 10, Endurance: 9, Vitality: 12, Strength: 12, Dexterity: 11, Intelligence: 8, Faith: 13, Luck: 11 } },
      { name: "Thief", stats: { Vigor: 10, Attunement: 11, Endurance: 10, Vitality: 9, Strength: 9, Dexterity: 13, Intelligence: 10, Faith: 8, Luck: 14 } },
      { name: "Assassin", stats: { Vigor: 10, Attunement: 14, Endurance: 11, Vitality: 10, Strength: 10, Dexterity: 14, Intelligence: 11, Faith: 9, Luck: 10 } },
      { name: "Sorcerer", stats: { Vigor: 9, Attunement: 16, Endurance: 9, Vitality: 7, Strength: 7, Dexterity: 12, Intelligence: 16, Faith: 7, Luck: 12 } },
      { name: "Pyromancer", stats: { Vigor: 11, Attunement: 12, Endurance: 10, Vitality: 8, Strength: 12, Dexterity: 9, Intelligence: 14, Faith: 14, Luck: 7 } },
      { name: "Cleric", stats: { Vigor: 10, Attunement: 14, Endurance: 9, Vitality: 7, Strength: 12, Dexterity: 8, Intelligence: 7, Faith: 16, Luck: 13 } },
      { name: "Deprived", stats: { Vigor: 10, Attunement: 10, Endurance: 10, Vitality: 10, Strength: 10, Dexterity: 10, Intelligence: 10, Faith: 10, Luck: 10 } },
    ],
    namePrefix: ["Siegward", "Anri", "Horace", "Yuria", "Orbeck", "Karla", "Greirat", "Leonhard", "Patches", "Irina"],
    nameSuffix: ["of Catarina", "of Astora", "the Hushed", "of Londor", "of Vinheim", "the Witch", "the Thief", "Ringfinger", "the Unbreakable", "of Carim"],
  },
  bloodborne: {
    name: "Bloodborne",
    shortName: "BB",
    statNames: ["Vitality", "Endurance", "Strength", "Skill", "Bloodtinge", "Arcane"],
    classes: [
      { name: "Milquetoast", stats: { Vitality: 11, Endurance: 10, Strength: 12, Skill: 10, Bloodtinge: 9, Arcane: 8 } },
      { name: "Lone Survivor", stats: { Vitality: 14, Endurance: 11, Strength: 11, Skill: 10, Bloodtinge: 7, Arcane: 7 } },
      { name: "Troubled Childhood", stats: { Vitality: 9, Endurance: 14, Strength: 9, Skill: 13, Bloodtinge: 6, Arcane: 9 } },
      { name: "Violent Past", stats: { Vitality: 12, Endurance: 11, Strength: 15, Skill: 9, Bloodtinge: 6, Arcane: 7 } },
      { name: "Professional", stats: { Vitality: 9, Endurance: 12, Strength: 9, Skill: 15, Bloodtinge: 7, Arcane: 8 } },
      { name: "Military Veteran", stats: { Vitality: 10, Endurance: 10, Strength: 14, Skill: 13, Bloodtinge: 7, Arcane: 6 } },
      { name: "Noble Scion", stats: { Vitality: 7, Endurance: 8, Strength: 9, Skill: 13, Bloodtinge: 14, Arcane: 9 } },
      { name: "Cruel Fate", stats: { Vitality: 10, Endurance: 12, Strength: 10, Skill: 9, Bloodtinge: 5, Arcane: 14 } },
      { name: "Waste of Skin", stats: { Vitality: 10, Endurance: 9, Strength: 10, Skill: 9, Bloodtinge: 7, Arcane: 9 } },
    ],
    namePrefix: ["Gehrman", "Eileen", "Djura", "Valtr", "Henriett", "Alfred", "Gascoigne", "Arianna", "Adella", "Gilbert"],
    nameSuffix: ["the First", "the Crow", "Retired", "Beast Eater", "of Cainhurst", "Executioner", "the Father", "of the Streets", "the Nun", "of Yharnam"],
  },
  eldenRing: {
    name: "Elden Ring",
    shortName: "ER",
    statNames: ["Vigor", "Mind", "Endurance", "Strength", "Dexterity", "Intelligence", "Faith", "Arcane"],
    classes: [
      { name: "Vagabond", stats: { Vigor: 15, Mind: 10, Endurance: 11, Strength: 14, Dexterity: 13, Intelligence: 9, Faith: 9, Arcane: 7 } },
      { name: "Warrior", stats: { Vigor: 11, Mind: 12, Endurance: 11, Strength: 10, Dexterity: 16, Intelligence: 10, Faith: 8, Arcane: 9 } },
      { name: "Hero", stats: { Vigor: 14, Mind: 9, Endurance: 12, Strength: 16, Dexterity: 9, Intelligence: 7, Faith: 8, Arcane: 11 } },
      { name: "Bandit", stats: { Vigor: 10, Mind: 11, Endurance: 10, Strength: 9, Dexterity: 13, Intelligence: 9, Faith: 8, Arcane: 14 } },
      { name: "Astrologer", stats: { Vigor: 9, Mind: 15, Endurance: 9, Strength: 8, Dexterity: 12, Intelligence: 16, Faith: 7, Arcane: 9 } },
      { name: "Prophet", stats: { Vigor: 10, Mind: 14, Endurance: 8, Strength: 11, Dexterity: 10, Intelligence: 7, Faith: 16, Arcane: 10 } },
      { name: "Samurai", stats: { Vigor: 12, Mind: 11, Endurance: 13, Strength: 12, Dexterity: 15, Intelligence: 9, Faith: 8, Arcane: 8 } },
      { name: "Prisoner", stats: { Vigor: 11, Mind: 12, Endurance: 11, Strength: 11, Dexterity: 14, Intelligence: 14, Faith: 6, Arcane: 9 } },
      { name: "Confessor", stats: { Vigor: 10, Mind: 13, Endurance: 10, Strength: 12, Dexterity: 12, Intelligence: 9, Faith: 14, Arcane: 9 } },
      { name: "Wretch", stats: { Vigor: 10, Mind: 10, Endurance: 10, Strength: 10, Dexterity: 10, Intelligence: 10, Faith: 10, Arcane: 10 } },
    ],
    namePrefix: ["Melina", "Ranni", "Blaidd", "Iji", "Rogier", "Nepheli", "Diallos", "Millicent", "Tanith", "Patches"],
    nameSuffix: ["the Kindling", "the Witch", "Halfwolf", "the Smith", "Spellblade", "Loux", "of Hoslow", "the Rotborn", "of Volcano", "the Untethered"],
  },
};

export const generateRandomName = (game: GameData): string => {
  // Only use namePrefix which contains actual single-word names
  return game.namePrefix[Math.floor(Math.random() * game.namePrefix.length)];
};

export const getRandomClass = (game: GameData): GameClass => {
  return game.classes[Math.floor(Math.random() * game.classes.length)];
};
