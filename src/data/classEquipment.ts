// Preferred weapons and magic types for each class by game

export interface ClassEquipment {
  weapon: string;
  weaponType: 'melee' | 'ranged' | 'magic' | 'hybrid';
  startingItem?: string;
}

// Weapon pools - all viable weapons a class can effectively use
export interface ClassWeaponPool {
  defaultWeapon: string;
  defaultType: 'melee' | 'ranged' | 'magic' | 'hybrid';
  weapons: Array<{ weapon: string; weaponType: 'melee' | 'ranged' | 'magic' | 'hybrid' }>;
  startingItem?: string;
}

// Starting items for each class by game
export const classStartingItems: Record<string, Record<string, string>> = {
  demonsSouls: {
    "Soldier": "Crescent Moon Grass",
    "Knight": "Unknown Hero's Soul",
    "Hunter": "Light Arrows",
    "Priest": "Talisman of God",
    "Magician": "Fragrant Ring",
    "Wanderer": "Crescent Moon Grass",
    "Barbarian": "Crescent Moon Grass",
    "Thief": "Assassin's Mask",
    "Temple Knight": "Talisman of God",
    "Royalty": "Fragrant Ring",
  },
  darkSouls1: {
    "Warrior": "Humanity",
    "Knight": "Humanity",
    "Wanderer": "Humanity",
    "Thief": "Master Key",
    "Bandit": "Humanity",
    "Hunter": "Humanity",
    "Sorcerer": "Sorcerer's Catalyst",
    "Pyromancer": "Pyromancy Flame",
    "Cleric": "Talisman",
    "Deprived": "Humanity",
  },
  darkSouls2: {
    "Warrior": "Lifegem",
    "Knight": "Lifegem",
    "Swordsman": "Lifegem",
    "Bandit": "Lifegem",
    "Cleric": "Sacred Chime",
    "Sorcerer": "Sorcerer's Staff",
    "Explorer": "Aromatic Ooze",
    "Deprived": "Handmaid's Ladle",
  },
  darkSouls3: {
    "Knight": "Ember",
    "Mercenary": "Ember",
    "Warrior": "Ember",
    "Herald": "Way of White Corona",
    "Thief": "Black Firebomb",
    "Assassin": "Spook Spell",
    "Sorcerer": "Young Dragon Ring",
    "Pyromancer": "Great Swamp Ring",
    "Cleric": "Morne's Ring",
    "Deprived": "Ember",
  },
  bloodborne: {
    "Milquetoast": "Blood Vials",
    "Lone Survivor": "Blood Vials",
    "Troubled Childhood": "Blood Vials",
    "Violent Past": "Blood Vials",
    "Professional": "Blood Vials",
    "Military Veteran": "Blood Vials",
    "Noble Scion": "Blood Vials",
    "Cruel Fate": "Blood Vials",
    "Waste of Skin": "Blood Vials",
  },
  eldenRing: {
    "Vagabond": "Golden Seed",
    "Warrior": "Golden Seed",
    "Hero": "Golden Seed",
    "Bandit": "Golden Seed",
    "Astrologer": "Glintstone Pebble",
    "Prophet": "Catch Flame",
    "Samurai": "Fire Arrows",
    "Prisoner": "Magic Glintblade",
    "Confessor": "Urgent Heal",
    "Wretch": "Golden Seed",
  },
};

export const classWeaponPools: Record<string, Record<string, ClassWeaponPool>> = {
  demonsSouls: {
    "Soldier": {
      defaultWeapon: "Sword & Shield",
      defaultType: "melee",
      weapons: [
        { weapon: "Sword & Shield", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Crossbow", weaponType: "ranged" },
      ]
    },
    "Knight": {
      defaultWeapon: "Greatsword",
      defaultType: "melee",
      weapons: [
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Ultra Greatsword", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Sword & Shield", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Greataxe", weaponType: "melee" },
      ]
    },
    "Hunter": {
      defaultWeapon: "Bow",
      defaultType: "ranged",
      weapons: [
        { weapon: "Bow", weaponType: "ranged" },
        { weapon: "Crossbow", weaponType: "ranged" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Dagger", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
      ]
    },
    "Priest": {
      defaultWeapon: "Miracles",
      defaultType: "magic",
      weapons: [
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Mace", weaponType: "melee" },
        { weapon: "Blessed Weapon", weaponType: "melee" },
        { weapon: "Talisman & Sword", weaponType: "hybrid" },
        { weapon: "Great Hammer", weaponType: "melee" },
      ]
    },
    "Magician": {
      defaultWeapon: "Sorcery",
      defaultType: "magic",
      weapons: [
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Catalyst & Sword", weaponType: "hybrid" },
        { weapon: "Enchanted Weapon", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Dagger", weaponType: "melee" },
      ]
    },
    "Wanderer": {
      defaultWeapon: "Curved Sword",
      defaultType: "melee",
      weapons: [
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
        { weapon: "Dual Blades", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Bow", weaponType: "ranged" },
      ]
    },
    "Barbarian": {
      defaultWeapon: "Greataxe",
      defaultType: "melee",
      weapons: [
        { weapon: "Greataxe", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Ultra Greatsword", weaponType: "melee" },
        { weapon: "Curved Greatsword", weaponType: "melee" },
        { weapon: "Fists", weaponType: "melee" },
        { weapon: "Club", weaponType: "melee" },
      ]
    },
    "Thief": {
      defaultWeapon: "Dagger",
      defaultType: "melee",
      weapons: [
        { weapon: "Dagger", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Rapier", weaponType: "melee" },
        { weapon: "Bow", weaponType: "ranged" },
        { weapon: "Parrying Dagger", weaponType: "melee" },
        { weapon: "Claws", weaponType: "melee" },
      ]
    },
    "Temple Knight": {
      defaultWeapon: "Halberd",
      defaultType: "melee",
      weapons: [
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Spear & Miracles", weaponType: "hybrid" },
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Blessed Weapon", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
      ]
    },
    "Royalty": {
      defaultWeapon: "Sorcery",
      defaultType: "magic",
      weapons: [
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Rapier & Sorcery", weaponType: "hybrid" },
        { weapon: "Enchanted Rapier", weaponType: "melee" },
        { weapon: "Catalyst & Dagger", weaponType: "hybrid" },
        { weapon: "Straight Sword", weaponType: "melee" },
      ]
    },
  },
  darkSouls1: {
    "Warrior": {
      defaultWeapon: "Straight Sword",
      defaultType: "melee",
      weapons: [
        { weapon: "Straight Sword", weaponType: "melee" },
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Axe", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
      ]
    },
    "Knight": {
      defaultWeapon: "Greatsword",
      defaultType: "melee",
      weapons: [
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Ultra Greatsword", weaponType: "melee" },
        { weapon: "Sword & Shield", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Greataxe", weaponType: "melee" },
      ]
    },
    "Wanderer": {
      defaultWeapon: "Curved Sword",
      defaultType: "melee",
      weapons: [
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Rapier", weaponType: "melee" },
        { weapon: "Dual Blades", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Whip", weaponType: "melee" },
      ]
    },
    "Thief": {
      defaultWeapon: "Dagger",
      defaultType: "melee",
      weapons: [
        { weapon: "Dagger", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Rapier", weaponType: "melee" },
        { weapon: "Bow", weaponType: "ranged" },
        { weapon: "Claws", weaponType: "melee" },
        { weapon: "Parrying Dagger", weaponType: "melee" },
      ]
    },
    "Bandit": {
      defaultWeapon: "Axe",
      defaultType: "melee",
      weapons: [
        { weapon: "Axe", weaponType: "melee" },
        { weapon: "Greataxe", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Club", weaponType: "melee" },
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Crossbow", weaponType: "ranged" },
      ]
    },
    "Hunter": {
      defaultWeapon: "Bow",
      defaultType: "ranged",
      weapons: [
        { weapon: "Bow", weaponType: "ranged" },
        { weapon: "Crossbow", weaponType: "ranged" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Dagger", weaponType: "melee" },
      ]
    },
    "Sorcerer": {
      defaultWeapon: "Sorcery",
      defaultType: "magic",
      weapons: [
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Enchanted Sword", weaponType: "melee" },
        { weapon: "Moonlight Greatsword", weaponType: "hybrid" },
        { weapon: "Catalyst & Dagger", weaponType: "hybrid" },
        { weapon: "Spear", weaponType: "melee" },
      ]
    },
    "Pyromancer": {
      defaultWeapon: "Pyromancy",
      defaultType: "magic",
      weapons: [
        { weapon: "Pyromancy", weaponType: "magic" },
        { weapon: "Flame & Axe", weaponType: "hybrid" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Caestus", weaponType: "melee" },
        { weapon: "Whip", weaponType: "melee" },
        { weapon: "Great Scythe", weaponType: "melee" },
      ]
    },
    "Cleric": {
      defaultWeapon: "Miracles",
      defaultType: "magic",
      weapons: [
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Mace", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Divine Weapon", weaponType: "melee" },
        { weapon: "Talisman & Sword", weaponType: "hybrid" },
      ]
    },
    "Deprived": {
      defaultWeapon: "Club",
      defaultType: "melee",
      weapons: [
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Greataxe", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Pyromancy", weaponType: "magic" },
        { weapon: "Bow", weaponType: "ranged" },
        { weapon: "Dual Blades", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
      ]
    },
  },
  darkSouls2: {
    "Warrior": {
      defaultWeapon: "Greatsword",
      defaultType: "melee",
      weapons: [
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Ultra Greatsword", weaponType: "melee" },
        { weapon: "Greataxe", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
      ]
    },
    "Knight": {
      defaultWeapon: "Sword & Shield",
      defaultType: "melee",
      weapons: [
        { weapon: "Sword & Shield", weaponType: "melee" },
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Mace", weaponType: "melee" },
        { weapon: "Lance", weaponType: "melee" },
      ]
    },
    "Swordsman": {
      defaultWeapon: "Dual Blades",
      defaultType: "melee",
      weapons: [
        { weapon: "Dual Blades", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Rapier", weaponType: "melee" },
        { weapon: "Twinblades", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
      ]
    },
    "Bandit": {
      defaultWeapon: "Axe & Bow",
      defaultType: "hybrid",
      weapons: [
        { weapon: "Axe & Bow", weaponType: "hybrid" },
        { weapon: "Greataxe", weaponType: "melee" },
        { weapon: "Crossbow", weaponType: "ranged" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Club", weaponType: "melee" },
        { weapon: "Dual Axes", weaponType: "melee" },
      ]
    },
    "Cleric": {
      defaultWeapon: "Miracles",
      defaultType: "magic",
      weapons: [
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Mace & Miracles", weaponType: "hybrid" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Lightning Weapon", weaponType: "melee" },
        { weapon: "Chime & Shield", weaponType: "hybrid" },
      ]
    },
    "Sorcerer": {
      defaultWeapon: "Sorcery",
      defaultType: "magic",
      weapons: [
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Staff & Sword", weaponType: "hybrid" },
        { weapon: "Enchanted Weapon", weaponType: "melee" },
        { weapon: "Blue Flame", weaponType: "hybrid" },
        { weapon: "Moonlight Greatsword", weaponType: "hybrid" },
      ]
    },
    "Explorer": {
      defaultWeapon: "Dagger",
      defaultType: "melee",
      weapons: [
        { weapon: "Dagger", weaponType: "melee" },
        { weapon: "Crossbow", weaponType: "ranged" },
        { weapon: "Rapier", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
        { weapon: "Whip", weaponType: "melee" },
        { weapon: "Bow", weaponType: "ranged" },
      ]
    },
    "Deprived": {
      defaultWeapon: "Fists",
      defaultType: "melee",
      weapons: [
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Greataxe", weaponType: "melee" },
        { weapon: "Twinblades", weaponType: "melee" },
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Hex", weaponType: "magic" },
        { weapon: "Bow", weaponType: "ranged" },
        { weapon: "Power Stance", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
      ]
    },
  },
  darkSouls3: {
    "Knight": {
      defaultWeapon: "Sword & Shield",
      defaultType: "melee",
      weapons: [
        { weapon: "Sword & Shield", weaponType: "melee" },
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Ultra Greatsword", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
      ]
    },
    "Mercenary": {
      defaultWeapon: "Dual Blades",
      defaultType: "melee",
      weapons: [
        { weapon: "Dual Blades", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Sellsword Twinblades", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
        { weapon: "Rapier", weaponType: "melee" },
      ]
    },
    "Warrior": {
      defaultWeapon: "Axe",
      defaultType: "melee",
      weapons: [
        { weapon: "Axe", weaponType: "melee" },
        { weapon: "Greataxe", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Ultra Greatsword", weaponType: "melee" },
        { weapon: "Curved Greatsword", weaponType: "melee" },
        { weapon: "Fists", weaponType: "melee" },
      ]
    },
    "Herald": {
      defaultWeapon: "Spear & Miracles",
      defaultType: "hybrid",
      weapons: [
        { weapon: "Spear & Miracles", weaponType: "hybrid" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Sword & Shield", weaponType: "melee" },
        { weapon: "Lightning Weapon", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
      ]
    },
    "Thief": {
      defaultWeapon: "Dagger & Bow",
      defaultType: "hybrid",
      weapons: [
        { weapon: "Dagger & Bow", weaponType: "hybrid" },
        { weapon: "Dagger", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Claws", weaponType: "melee" },
        { weapon: "Rapier", weaponType: "melee" },
        { weapon: "Bow", weaponType: "ranged" },
      ]
    },
    "Assassin": {
      defaultWeapon: "Thrusting Sword & Sorcery",
      defaultType: "hybrid",
      weapons: [
        { weapon: "Thrusting Sword & Sorcery", weaponType: "hybrid" },
        { weapon: "Rapier", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Dagger", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
      ]
    },
    "Sorcerer": {
      defaultWeapon: "Sorcery",
      defaultType: "magic",
      weapons: [
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Crystal Sage Rapier", weaponType: "hybrid" },
        { weapon: "Moonlight Greatsword", weaponType: "hybrid" },
        { weapon: "Staff & Dagger", weaponType: "hybrid" },
        { weapon: "Enchanted Weapon", weaponType: "melee" },
      ]
    },
    "Pyromancer": {
      defaultWeapon: "Pyromancy",
      defaultType: "magic",
      weapons: [
        { weapon: "Pyromancy", weaponType: "magic" },
        { weapon: "Demon's Fist", weaponType: "melee" },
        { weapon: "Flame & Axe", weaponType: "hybrid" },
        { weapon: "Dark Pyromancy", weaponType: "magic" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Whip", weaponType: "melee" },
      ]
    },
    "Cleric": {
      defaultWeapon: "Miracles",
      defaultType: "magic",
      weapons: [
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Mace", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Chime & Sword", weaponType: "hybrid" },
        { weapon: "Lightning Weapon", weaponType: "melee" },
      ]
    },
    "Deprived": {
      defaultWeapon: "Club",
      defaultType: "melee",
      weapons: [
        { weapon: "Ultra Greatsword", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Miracles", weaponType: "magic" },
        { weapon: "Pyromancy", weaponType: "magic" },
        { weapon: "Bow", weaponType: "ranged" },
        { weapon: "Dual Blades", weaponType: "melee" },
        { weapon: "Curved Greatsword", weaponType: "melee" },
      ]
    },
  },
  bloodborne: {
    "Milquetoast": {
      defaultWeapon: "Trick Weapon",
      defaultType: "melee",
      weapons: [
        { weapon: "Saw Cleaver", weaponType: "melee" },
        { weapon: "Hunter Axe", weaponType: "melee" },
        { weapon: "Threaded Cane", weaponType: "melee" },
        { weapon: "Ludwig's Holy Blade", weaponType: "melee" },
        { weapon: "Kirkhammer", weaponType: "melee" },
        { weapon: "Saw Spear", weaponType: "melee" },
      ]
    },
    "Lone Survivor": {
      defaultWeapon: "Axe",
      defaultType: "melee",
      weapons: [
        { weapon: "Hunter Axe", weaponType: "melee" },
        { weapon: "Kirkhammer", weaponType: "melee" },
        { weapon: "Ludwig's Holy Blade", weaponType: "melee" },
        { weapon: "Whirligig Saw", weaponType: "melee" },
        { weapon: "Amygdalan Arm", weaponType: "melee" },
        { weapon: "Beast Cutter", weaponType: "melee" },
      ]
    },
    "Troubled Childhood": {
      defaultWeapon: "Cane",
      defaultType: "melee",
      weapons: [
        { weapon: "Threaded Cane", weaponType: "melee" },
        { weapon: "Blade of Mercy", weaponType: "melee" },
        { weapon: "Rakuyo", weaponType: "melee" },
        { weapon: "Burial Blade", weaponType: "melee" },
        { weapon: "Beasthunter Saif", weaponType: "melee" },
        { weapon: "Church Pick", weaponType: "melee" },
      ]
    },
    "Violent Past": {
      defaultWeapon: "Saw Blade",
      defaultType: "melee",
      weapons: [
        { weapon: "Saw Cleaver", weaponType: "melee" },
        { weapon: "Saw Spear", weaponType: "melee" },
        { weapon: "Whirligig Saw", weaponType: "melee" },
        { weapon: "Beast Claws", weaponType: "melee" },
        { weapon: "Stake Driver", weaponType: "melee" },
        { weapon: "Boom Hammer", weaponType: "melee" },
      ]
    },
    "Professional": {
      defaultWeapon: "Cane",
      defaultType: "melee",
      weapons: [
        { weapon: "Threaded Cane", weaponType: "melee" },
        { weapon: "Blade of Mercy", weaponType: "melee" },
        { weapon: "Rakuyo", weaponType: "melee" },
        { weapon: "Reiterpallasch", weaponType: "hybrid" },
        { weapon: "Chikage", weaponType: "melee" },
        { weapon: "Simon's Bowblade", weaponType: "hybrid" },
      ]
    },
    "Military Veteran": {
      defaultWeapon: "Axe",
      defaultType: "melee",
      weapons: [
        { weapon: "Hunter Axe", weaponType: "melee" },
        { weapon: "Ludwig's Holy Blade", weaponType: "melee" },
        { weapon: "Holy Moonlight Sword", weaponType: "hybrid" },
        { weapon: "Kirkhammer", weaponType: "melee" },
        { weapon: "Whirligig Saw", weaponType: "melee" },
        { weapon: "Beasthunter Saif", weaponType: "melee" },
      ]
    },
    "Noble Scion": {
      defaultWeapon: "Rapier",
      defaultType: "melee",
      weapons: [
        { weapon: "Reiterpallasch", weaponType: "hybrid" },
        { weapon: "Chikage", weaponType: "melee" },
        { weapon: "Evelyn Pistol", weaponType: "ranged" },
        { weapon: "Simon's Bowblade", weaponType: "hybrid" },
        { weapon: "Bloodletter", weaponType: "melee" },
        { weapon: "Rifle Spear", weaponType: "hybrid" },
      ]
    },
    "Cruel Fate": {
      defaultWeapon: "Arcane",
      defaultType: "magic",
      weapons: [
        { weapon: "Arcane", weaponType: "magic" },
        { weapon: "Holy Moonlight Sword", weaponType: "hybrid" },
        { weapon: "Logarius' Wheel", weaponType: "melee" },
        { weapon: "Kos Parasite", weaponType: "magic" },
        { weapon: "Tonitrus", weaponType: "melee" },
        { weapon: "Burial Blade", weaponType: "melee" },
      ]
    },
    "Waste of Skin": {
      defaultWeapon: "Fists",
      defaultType: "melee",
      weapons: [
        { weapon: "Saw Cleaver", weaponType: "melee" },
        { weapon: "Ludwig's Holy Blade", weaponType: "melee" },
        { weapon: "Chikage", weaponType: "melee" },
        { weapon: "Burial Blade", weaponType: "melee" },
        { weapon: "Arcane", weaponType: "magic" },
        { weapon: "Bloodtinge Build", weaponType: "hybrid" },
        { weapon: "Whirligig Saw", weaponType: "melee" },
        { weapon: "Rakuyo", weaponType: "melee" },
        { weapon: "Beast Claws", weaponType: "melee" },
        { weapon: "Holy Moonlight Sword", weaponType: "hybrid" },
      ]
    },
  },
  eldenRing: {
    "Vagabond": {
      defaultWeapon: "Sword & Shield",
      defaultType: "melee",
      weapons: [
        { weapon: "Sword & Shield", weaponType: "melee" },
        { weapon: "Greatsword", weaponType: "melee" },
        { weapon: "Halberd", weaponType: "melee" },
        { weapon: "Colossal Sword", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Spear", weaponType: "melee" },
      ]
    },
    "Warrior": {
      defaultWeapon: "Dual Blades",
      defaultType: "melee",
      weapons: [
        { weapon: "Dual Blades", weaponType: "melee" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Katana", weaponType: "melee" },
        { weapon: "Twinblades", weaponType: "melee" },
        { weapon: "Straight Sword", weaponType: "melee" },
        { weapon: "Rapier", weaponType: "melee" },
      ]
    },
    "Hero": {
      defaultWeapon: "Greataxe",
      defaultType: "melee",
      weapons: [
        { weapon: "Greataxe", weaponType: "melee" },
        { weapon: "Colossal Weapon", weaponType: "melee" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Curved Greatsword", weaponType: "melee" },
        { weapon: "Axe", weaponType: "melee" },
        { weapon: "Fists", weaponType: "melee" },
      ]
    },
    "Bandit": {
      defaultWeapon: "Dagger & Bow",
      defaultType: "hybrid",
      weapons: [
        { weapon: "Dagger & Bow", weaponType: "hybrid" },
        { weapon: "Curved Sword", weaponType: "melee" },
        { weapon: "Claws", weaponType: "melee" },
        { weapon: "Reduvia", weaponType: "melee" },
        { weapon: "Crossbow", weaponType: "ranged" },
        { weapon: "Blood Weapons", weaponType: "melee" },
      ]
    },
    "Astrologer": {
      defaultWeapon: "Sorcery",
      defaultType: "magic",
      weapons: [
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Carian Sorceries", weaponType: "magic" },
        { weapon: "Moonveil", weaponType: "hybrid" },
        { weapon: "Dark Moon Greatsword", weaponType: "hybrid" },
        { weapon: "Staff & Rapier", weaponType: "hybrid" },
        { weapon: "Glintstone Weapons", weaponType: "melee" },
      ]
    },
    "Prophet": {
      defaultWeapon: "Incantations",
      defaultType: "magic",
      weapons: [
        { weapon: "Incantations", weaponType: "magic" },
        { weapon: "Dragon Incantations", weaponType: "magic" },
        { weapon: "Coded Sword", weaponType: "melee" },
        { weapon: "Seal & Spear", weaponType: "hybrid" },
        { weapon: "Great Hammer", weaponType: "melee" },
        { weapon: "Lightning Weapons", weaponType: "melee" },
      ]
    },
    "Samurai": {
      defaultWeapon: "Katana & Bow",
      defaultType: "hybrid",
      weapons: [
        { weapon: "Katana & Bow", weaponType: "hybrid" },
        { weapon: "Uchigatana", weaponType: "melee" },
        { weapon: "Nagakiba", weaponType: "melee" },
        { weapon: "Hand of Malenia", weaponType: "melee" },
        { weapon: "Dual Katanas", weaponType: "melee" },
        { weapon: "Longbow", weaponType: "ranged" },
      ]
    },
    "Prisoner": {
      defaultWeapon: "Thrusting Sword & Sorcery",
      defaultType: "hybrid",
      weapons: [
        { weapon: "Thrusting Sword & Sorcery", weaponType: "hybrid" },
        { weapon: "Rapier", weaponType: "melee" },
        { weapon: "Moonveil", weaponType: "hybrid" },
        { weapon: "Wing of Astel", weaponType: "hybrid" },
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Carian Knight's Sword", weaponType: "melee" },
      ]
    },
    "Confessor": {
      defaultWeapon: "Sword & Incantations",
      defaultType: "hybrid",
      weapons: [
        { weapon: "Sword & Incantations", weaponType: "hybrid" },
        { weapon: "Cipher Pata", weaponType: "melee" },
        { weapon: "Coded Sword", weaponType: "melee" },
        { weapon: "Halo Scythe", weaponType: "melee" },
        { weapon: "Incantations", weaponType: "magic" },
        { weapon: "Greatsword", weaponType: "melee" },
      ]
    },
    "Wretch": {
      defaultWeapon: "Club",
      defaultType: "melee",
      weapons: [
        { weapon: "Colossal Sword", weaponType: "melee" },
        { weapon: "Dual Katanas", weaponType: "melee" },
        { weapon: "Colossal Weapon", weaponType: "melee" },
        { weapon: "Sorcery", weaponType: "magic" },
        { weapon: "Incantations", weaponType: "magic" },
        { weapon: "Dragon Communion", weaponType: "magic" },
        { weapon: "Bow", weaponType: "ranged" },
        { weapon: "Fists & Claws", weaponType: "melee" },
        { weapon: "Moonveil", weaponType: "hybrid" },
        { weapon: "Rivers of Blood", weaponType: "melee" },
      ]
    },
  },
};

// Legacy support - returns the default equipment
export const classEquipment: Record<string, Record<string, ClassEquipment>> = Object.fromEntries(
  Object.entries(classWeaponPools).map(([gameKey, classes]) => [
    gameKey,
    Object.fromEntries(
      Object.entries(classes).map(([className, pool]) => [
        className,
        { weapon: pool.defaultWeapon, weaponType: pool.defaultType }
      ])
    )
  ])
);

export const getClassEquipment = (gameKey: string, className: string): ClassEquipment => {
  const gameEquipment = classEquipment[gameKey];
  if (gameEquipment && gameEquipment[className]) {
    return gameEquipment[className];
  }
  // Fallback
  return { weapon: "Fists", weaponType: "melee" };
};

// NEW: Get a random weapon from the pool for experienced players
export const getRandomClassEquipment = (gameKey: string, className: string): ClassEquipment => {
  const gamePools = classWeaponPools[gameKey];
  const startingItem = classStartingItems[gameKey]?.[className];
  
  if (gamePools && gamePools[className]) {
    const pool = gamePools[className];
    const randomIndex = Math.floor(Math.random() * pool.weapons.length);
    const weapon = pool.weapons[randomIndex];
    return {
      ...weapon,
      startingItem,
    };
  }
  // Fallback
  return { weapon: "Fists", weaponType: "melee", startingItem };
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
