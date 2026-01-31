// Large pool of fantasy names for character generation
// Organized by style/origin for variety

const darkNames = [
  "Aldric", "Bane", "Cael", "Dusk", "Ember", "Fenris", "Grim", "Havoc", "Ivor", "Jett",
  "Kael", "Lycan", "Moros", "Nox", "Onyx", "Pyre", "Quell", "Raven", "Shade", "Thorn",
  "Umbra", "Vex", "Wraith", "Xander", "Ymir", "Zephyr", "Ashen", "Blight", "Carrion", "Dread",
  "Erebus", "Fang", "Gloom", "Hex", "Infernal", "Jinx", "Knell", "Lament", "Malice", "Nethys",
  "Omen", "Plague", "Ruin", "Scorn", "Torment", "Vile", "Woe", "Xerath", "Yorn", "Zenith"
];

const nobleNames = [
  "Adelaide", "Beatrix", "Cordelia", "Delphine", "Elara", "Fiona", "Gwendolyn", "Helena", "Isolde", "Juliana",
  "Katarina", "Lysandra", "Morgana", "Natalia", "Octavia", "Penelope", "Quintessa", "Rosalind", "Seraphina", "Theodora",
  "Ursula", "Valentina", "Wilhelmina", "Xiomara", "Yvaine", "Zelda", "Arabella", "Brunhilde", "Cassandra", "Demetria",
  "Evangeline", "Francesca", "Genevieve", "Henrietta", "Isadora", "Josephine", "Konstantina", "Lucretia", "Marguerite", "Nicolette",
  "Ophelia", "Persephone", "Rowena", "Sabrina", "Tatiana", "Vivienne", "Winifred", "Yseult", "Zamira", "Adriana"
];

const warriorNames = [
  "Agnar", "Bjorn", "Cormac", "Drago", "Erik", "Fenrir", "Gunnar", "Harald", "Ingvar", "Jarl",
  "Knut", "Leif", "Magnus", "Njord", "Olaf", "Ragnar", "Sigurd", "Thorin", "Ulf", "Vidar",
  "Wulfric", "Yngvar", "Zoran", "Aleksei", "Boris", "Cyrus", "Dimitri", "Einar", "Fyodor", "Gregor",
  "Hector", "Ivan", "Jareth", "Konrad", "Lothar", "Mikhail", "Nikolai", "Oleg", "Pavel", "Roderick",
  "Sven", "Theron", "Ulric", "Viktor", "Werner", "Xavian", "Yorick", "Zoltan", "Ares", "Brutus"
];

const mysticNames = [
  "Azura", "Briar", "Circe", "Dahlia", "Elune", "Freya", "Gaia", "Hecate", "Iris", "Jade",
  "Kira", "Luna", "Mira", "Nova", "Opal", "Pearl", "Quorra", "Rhea", "Selene", "Terra",
  "Uma", "Vera", "Willow", "Xyla", "Yara", "Zara", "Aether", "Brynn", "Crystal", "Dawn",
  "Echo", "Fae", "Glimmer", "Haven", "Ivy", "Jewel", "Karma", "Lira", "Mystic", "Nebula",
  "Oracle", "Pixie", "Rune", "Sage", "Tempest", "Veil", "Whisper", "Zephyra", "Aurora", "Celeste"
];

const ancientNames = [
  "Aelric", "Balthazar", "Cassius", "Darius", "Erasmus", "Fabian", "Gallus", "Hadrian", "Ignatius", "Julius",
  "Kaius", "Lucius", "Marcus", "Nero", "Octavius", "Pontius", "Quintus", "Remus", "Septimus", "Titus",
  "Ulysses", "Valerius", "Wolfram", "Xerxes", "Yusuf", "Zachariah", "Alaric", "Benedict", "Constantine", "Dominic",
  "Edmund", "Ferdinand", "Godfrey", "Heinrich", "Isidore", "Jerome", "Leopold", "Maximilian", "Nathaniel", "Oswald",
  "Percival", "Reginald", "Sebastian", "Tristan", "Ulrich", "Valerian", "Wilhelm", "Xavier", "Yosef", "Zacharias"
];

const wildNames = [
  "Ash", "Brook", "Clay", "Drift", "Elm", "Flint", "Glen", "Heath", "Ivy", "Jay",
  "Kite", "Lark", "Marsh", "North", "Oak", "Pine", "Quill", "Ridge", "Stone", "Tarn",
  "Vale", "West", "Yarrow", "Alder", "Birch", "Cedar", "Dale", "Fern", "Grove", "Hazel",
  "Jasper", "Kai", "Lake", "Moss", "Nettle", "Orion", "Pike", "Rain", "Sky", "Talon",
  "Umber", "Vine", "Wolf", "Wren", "Yew", "Zephyr", "Bramble", "Cliff", "Dune", "Fox"
];

const exoticNames = [
  "Akira", "Bao", "Chen", "Dao", "Eiji", "Fei", "Goro", "Hana", "Isamu", "Jin",
  "Kenji", "Li", "Mei", "Nobu", "Ori", "Ping", "Qiang", "Ren", "Suki", "Tao",
  "Ume", "Vaan", "Wei", "Xiu", "Yuki", "Zhen", "Amara", "Basira", "Chandra", "Devika",
  "Eshe", "Farah", "Gauri", "Hasina", "Indira", "Jaya", "Kali", "Lakshmi", "Maya", "Nadia",
  "Omari", "Priya", "Rani", "Sita", "Tala", "Veda", "Zara", "Aaliyah", "Kalani", "Makani"
];

const harshNames = [
  "Skar", "Grath", "Vorn", "Krag", "Mord", "Throk", "Grul", "Brak", "Drog", "Harg",
  "Korg", "Lurk", "Murg", "Narg", "Org", "Prak", "Rusk", "Skrag", "Turg", "Vrak",
  "Wurg", "Yarg", "Zug", "Gorr", "Krul", "Thul", "Brax", "Crag", "Drex", "Forg",
  "Groth", "Hork", "Jark", "Krath", "Lurtz", "Morgh", "Norg", "Prug", "Ragh", "Skorn",
  "Thrax", "Urzog", "Vorg", "Wrak", "Xorn", "Yurg", "Zarg", "Grok", "Krusk", "Thrag"
];

const etherealNames = [
  "Aerin", "Beleth", "Cyris", "Daeris", "Eolande", "Faelan", "Galeth", "Helios", "Ilmaris", "Jorel",
  "Kaelith", "Loreth", "Maelith", "Naelin", "Orelith", "Phaedra", "Quelith", "Raelin", "Syleth", "Taeris",
  "Ulveth", "Vaelith", "Welith", "Xaelith", "Yaerin", "Zaelith", "Aelindra", "Baelis", "Caelis", "Daelith",
  "Elanis", "Faelith", "Gaelith", "Haelith", "Ilanis", "Jaelith", "Kaelin", "Laelith", "Maelin", "Naelith",
  "Olanis", "Paelith", "Qaelin", "Raelith", "Saelin", "Taelith", "Ulanis", "Vaelin", "Waelith", "Xaelin"
];

const commonNames = [
  "Abel", "Bram", "Cole", "Drew", "Evan", "Finn", "Grant", "Hugh", "Ian", "Jack",
  "Kurt", "Leon", "Miles", "Neil", "Owen", "Paul", "Quinn", "Ross", "Sean", "Todd",
  "Victor", "Wade", "Zack", "Anna", "Beth", "Cora", "Dana", "Emma", "Faith", "Grace",
  "Hope", "Iris", "Jane", "Kate", "Lily", "Mara", "Nora", "Olive", "Petra", "Rose",
  "Sara", "Tess", "Una", "Vera", "Wendy", "Xena", "Yara", "Zoe", "Adam", "Blake"
];

const sinisterNames = [
  "Malachar", "Vexion", "Draketh", "Morthos", "Grimshaw", "Ravenna", "Belladonna", "Nocturne", "Vesper", "Obsidian",
  "Necroth", "Acherus", "Valthor", "Morvain", "Tenebris", "Sanguine", "Morwen", "Draven", "Ashford", "Blackwood",
  "Crowley", "Darkmore", "Ebon", "Grimoire", "Holloway", "Inkheart", "Jadis", "Kilgrave", "Lazarus", "Mordecai",
  "Nightshade", "Orcus", "Pestilence", "Quietus", "Ravage", "Stygian", "Thanatos", "Umber", "Vicious", "Wither",
  "Xanatos", "Yarrow", "Zarathos", "Abaddon", "Belial", "Cerberus", "Damien", "Erebos", "Famine", "Gehenna"
];

const valiantNames = [
  "Aldwin", "Baelor", "Cedric", "Darian", "Edric", "Florian", "Gareth", "Hadwin", "Idris", "Jarvis",
  "Kendric", "Landon", "Merrick", "Norvin", "Osric", "Preston", "Quillan", "Roland", "Sterling", "Terran",
  "Unwin", "Varian", "Walden", "Yardley", "Aldric", "Brennan", "Corvin", "Dalton", "Everett", "Fletcher",
  "Godwin", "Halden", "Irving", "Jasper", "Kellan", "Lachlan", "Madden", "Newton", "Orson", "Palmer",
  "Radley", "Sawyer", "Thane", "Upton", "Vance", "Warren", "Wyatt", "Yves", "Zander", "Alden"
];

// Combine all name pools
export const allFantasyNames: string[] = [
  ...darkNames,
  ...nobleNames,
  ...warriorNames,
  ...mysticNames,
  ...ancientNames,
  ...wildNames,
  ...exoticNames,
  ...harshNames,
  ...etherealNames,
  ...commonNames,
  ...sinisterNames,
  ...valiantNames,
];

// Get a random fantasy name
export const getRandomFantasyName = (): string => {
  return allFantasyNames[Math.floor(Math.random() * allFantasyNames.length)];
};

// Total count for reference
export const totalNameCount = allFantasyNames.length;
