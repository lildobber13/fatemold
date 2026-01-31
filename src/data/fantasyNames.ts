// Fantasy names organized by gender for character generation

const masculineNames = [
  // Dark/Sinister
  "Aldric", "Bane", "Cael", "Dusk", "Fenris", "Grim", "Havoc", "Ivor", "Jett",
  "Kael", "Lycan", "Moros", "Nox", "Onyx", "Pyre", "Quell", "Shade", "Thorn",
  "Vex", "Wraith", "Xander", "Ymir", "Ashen", "Blight", "Carrion", "Dread",
  "Erebus", "Fang", "Gloom", "Hex", "Knell", "Malice", "Nethys", "Omen", "Ruin",
  
  // Warrior
  "Agnar", "Bjorn", "Cormac", "Drago", "Erik", "Fenrir", "Gunnar", "Harald", "Ingvar", "Jarl",
  "Knut", "Leif", "Magnus", "Njord", "Olaf", "Ragnar", "Sigurd", "Thorin", "Ulf", "Vidar",
  "Wulfric", "Yngvar", "Zoran", "Aleksei", "Boris", "Cyrus", "Dimitri", "Einar", "Fyodor", "Gregor",
  "Hector", "Ivan", "Jareth", "Konrad", "Lothar", "Mikhail", "Nikolai", "Oleg", "Pavel", "Roderick",
  "Sven", "Theron", "Ulric", "Viktor", "Werner", "Xavian", "Yorick", "Zoltan", "Ares", "Brutus",
  
  // Ancient
  "Aelric", "Balthazar", "Cassius", "Darius", "Erasmus", "Fabian", "Gallus", "Hadrian", "Ignatius", "Julius",
  "Kaius", "Lucius", "Marcus", "Nero", "Octavius", "Pontius", "Quintus", "Remus", "Septimus", "Titus",
  "Ulysses", "Valerius", "Wolfram", "Xerxes", "Yusuf", "Zachariah", "Alaric", "Benedict", "Constantine", "Dominic",
  "Edmund", "Ferdinand", "Godfrey", "Heinrich", "Isidore", "Jerome", "Leopold", "Maximilian", "Nathaniel", "Oswald",
  "Percival", "Reginald", "Sebastian", "Tristan", "Valerian", "Wilhelm", "Xavier",
  
  // Wild/Nature
  "Ash", "Brook", "Clay", "Drift", "Elm", "Flint", "Glen", "Heath", "Jay",
  "Kite", "Marsh", "North", "Oak", "Pine", "Quill", "Ridge", "Stone", "Tarn",
  "Vale", "West", "Alder", "Birch", "Cedar", "Dale", "Grove",
  "Jasper", "Kai", "Lake", "Moss", "Orion", "Pike", "Talon", "Wolf", "Yew", "Cliff", "Fox",
  
  // Exotic
  "Akira", "Bao", "Chen", "Dao", "Eiji", "Goro", "Isamu", "Jin",
  "Kenji", "Nobu", "Qiang", "Ren", "Tao", "Vaan", "Wei", "Omari",
  
  // Harsh
  "Skar", "Grath", "Vorn", "Krag", "Mord", "Throk", "Grul", "Brak", "Drog", "Harg",
  "Korg", "Lurk", "Murg", "Narg", "Org", "Prak", "Rusk", "Skrag", "Turg", "Vrak",
  "Gorr", "Krul", "Thul", "Brax", "Crag", "Drex", "Forg", "Groth", "Hork", "Krath",
  "Lurtz", "Morgh", "Norg", "Skorn", "Thrax", "Urzog", "Vorg", "Grok", "Krusk", "Thrag",
  
  // Ethereal
  "Beleth", "Cyris", "Daeris", "Faelan", "Galeth", "Helios", "Jorel",
  "Kaelith", "Loreth", "Maelith", "Orelith", "Raelin", "Syleth", "Taeris",
  "Ulveth", "Vaelith", "Baelis", "Caelis",
  
  // Common
  "Abel", "Bram", "Cole", "Drew", "Evan", "Finn", "Grant", "Hugh", "Ian", "Jack",
  "Kurt", "Leon", "Miles", "Neil", "Owen", "Paul", "Quinn", "Ross", "Sean", "Todd",
  "Victor", "Wade", "Zack", "Adam", "Blake",
  
  // Sinister
  "Malachar", "Vexion", "Draketh", "Morthos", "Grimshaw", "Obsidian",
  "Necroth", "Acherus", "Valthor", "Morvain", "Tenebris", "Draven", "Ashford", "Blackwood",
  "Crowley", "Darkmore", "Ebon", "Grimoire", "Holloway", "Inkheart", "Kilgrave", "Lazarus", "Mordecai",
  "Orcus", "Stygian", "Thanatos", "Xanatos", "Zarathos", "Abaddon", "Belial", "Cerberus", "Damien", "Erebos",
  
  // Valiant
  "Aldwin", "Baelor", "Cedric", "Darian", "Edric", "Florian", "Gareth", "Hadwin", "Idris", "Jarvis",
  "Kendric", "Landon", "Merrick", "Norvin", "Osric", "Preston", "Quillan", "Roland", "Sterling", "Terran",
  "Unwin", "Varian", "Walden", "Yardley", "Brennan", "Corvin", "Dalton", "Everett", "Fletcher",
  "Godwin", "Halden", "Irving", "Kellan", "Lachlan", "Madden", "Newton", "Orson", "Palmer",
  "Radley", "Sawyer", "Thane", "Upton", "Vance", "Warren", "Wyatt", "Yves", "Zander", "Alden",
];

const feminineNames = [
  // Noble
  "Adelaide", "Beatrix", "Cordelia", "Delphine", "Elara", "Fiona", "Gwendolyn", "Helena", "Isolde", "Juliana",
  "Katarina", "Lysandra", "Morgana", "Natalia", "Octavia", "Penelope", "Quintessa", "Rosalind", "Seraphina", "Theodora",
  "Ursula", "Valentina", "Wilhelmina", "Xiomara", "Yvaine", "Zelda", "Arabella", "Brunhilde", "Cassandra", "Demetria",
  "Evangeline", "Francesca", "Genevieve", "Henrietta", "Isadora", "Josephine", "Konstantina", "Lucretia", "Marguerite", "Nicolette",
  "Ophelia", "Persephone", "Rowena", "Sabrina", "Tatiana", "Vivienne", "Winifred", "Yseult", "Zamira", "Adriana",
  
  // Mystic
  "Azura", "Briar", "Circe", "Dahlia", "Elune", "Freya", "Gaia", "Hecate", "Iris", "Jade",
  "Kira", "Luna", "Mira", "Nova", "Opal", "Pearl", "Quorra", "Rhea", "Selene", "Terra",
  "Uma", "Vera", "Willow", "Xyla", "Yara", "Zara", "Brynn", "Crystal", "Dawn",
  "Echo", "Fae", "Glimmer", "Haven", "Ivy", "Jewel", "Karma", "Lira", "Nebula",
  "Oracle", "Pixie", "Rune", "Sage", "Tempest", "Veil", "Whisper", "Zephyra", "Aurora", "Celeste",
  
  // Wild/Nature
  "Lark", "Fern", "Hazel", "Rain", "Sky", "Wren", "Bramble", "Dune",
  "Nettle", "Vine", "Yarrow",
  
  // Exotic
  "Hana", "Li", "Mei", "Suki", "Ume", "Xiu", "Yuki", "Amara", "Basira", "Chandra", "Devika",
  "Eshe", "Farah", "Gauri", "Hasina", "Indira", "Jaya", "Kali", "Lakshmi", "Maya", "Nadia",
  "Priya", "Rani", "Sita", "Tala", "Veda", "Aaliyah", "Kalani", "Makani",
  
  // Ethereal
  "Aerin", "Eolande", "Ilmaris", "Naelin", "Phaedra", "Quelith", "Yaerin", "Zaelith", 
  "Aelindra", "Daelith", "Elanis", "Faelith", "Gaelith", "Haelith", "Ilanis", "Jaelith", 
  "Kaelin", "Laelith", "Maelin", "Naelith", "Olanis", "Paelith", "Qaelin", "Raelith", 
  "Saelin", "Taelith", "Ulanis", "Vaelin", "Waelith", "Xaelin",
  
  // Common
  "Anna", "Beth", "Cora", "Dana", "Emma", "Faith", "Grace",
  "Hope", "Jane", "Kate", "Lily", "Mara", "Nora", "Olive", "Petra", "Rose",
  "Sara", "Tess", "Una", "Wendy", "Xena", "Zoe",
  
  // Sinister
  "Ravenna", "Belladonna", "Nocturne", "Vesper", "Sanguine", "Morwen", "Jadis",
  "Nightshade", "Pestilence", "Quietus", "Ravage", "Wither", "Famine", "Gehenna",
];

// Get a random fantasy name based on gender
export const getRandomFantasyName = (gender: string): string => {
  const names = gender === "Female" ? feminineNames : masculineNames;
  return names[Math.floor(Math.random() * names.length)];
};

// Total counts for reference
export const totalNameCount = masculineNames.length + feminineNames.length;
