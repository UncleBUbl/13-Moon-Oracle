
export const MOON_NAMES = [
  "Magnetic",
  "Lunar",
  "Electric",
  "Self-Existing",
  "Overtone",
  "Rhythmic",
  "Resonant",
  "Galactic",
  "Solar",
  "Planetary",
  "Spectral",
  "Crystal",
  "Cosmic"
];

export const MOON_TOTEMS = [
  "Bat", "Scorpion", "Deer", "Owl", "Peacock", 
  "Lizard", "Monkey", "Hawk", "Jaguar", "Dog", 
  "Serpent", "Rabbit", "Turtle"
];

export const DAY_NAMES = [
  "Dali", "Seli", "Gamma", "Kali", "Alpha", "Limi", "Silio"
];

export const PLASMA_COLORS = [
  "bg-yellow-400 shadow-yellow-400/50", // Dali
  "bg-red-500 shadow-red-500/50",       // Seli
  "bg-white shadow-white/50",           // Gamma
  "bg-blue-500 shadow-blue-500/50",     // Kali
  "bg-green-500 shadow-green-500/50",   // Alpha
  "bg-black border border-white shadow-gray-500/50", // Limi (often Black/Jade)
  "bg-purple-500 shadow-purple-500/50"  // Silio
];

// Mapping for atmospheric background: Dali=Red, Seli=Orange, Gamma=Yellow, Kali=Blue, Alpha=Green, Limi=Violet, Silio=White
export const PLASMA_BG_GRADIENTS = [
  "from-red-900/40 via-slate-950 to-black",       // Dali (Deep Red)
  "from-orange-900/40 via-slate-950 to-black",    // Seli (Orange)
  "from-yellow-900/30 via-slate-950 to-black",    // Gamma (Yellow)
  "from-blue-900/40 via-slate-950 to-black",      // Kali (Blue)
  "from-emerald-900/40 via-slate-950 to-black",   // Alpha (Green)
  "from-violet-900/40 via-slate-950 to-black",    // Limi (Violet)
  "from-slate-100/20 via-slate-950 to-black"      // Silio (White/Crystal)
];

export const DAY_QUALITIES = [
  "Target", "Flow", "Pacify", "Establish", "Release", "Purify", "Discharge"
];

// Plasma-specific affirmations. Each line names the plasma's actual work
// instead of a generic template suffix.
export const PLASMA_AFFIRMATIONS = [
  "Dali: I set one target and let the rest of the day orbit it.",        // Target
  "Seli: I move with the current I am actually in, not the one I wish for.", // Flow
  "Gamma: I pacify the field before I try to change it.",                // Pacify
  "Kali: I establish the form; what has no form cannot hold power.",     // Establish
  "Alpha: I release the grip and let the signal pass through.",          // Release
  "Limi: I purify the channel — one input removed, one truth kept.",     // Purify
  "Silio: I discharge what is finished and do not carry it into tomorrow." // Discharge
];

export const SOLAR_SEALS = [
  "Dragon", "Wind", "Night", "Seed", "Serpent", 
  "Worldbridger", "Hand", "Star", "Moon", "Dog", 
  "Monkey", "Human", "Skywalker", "Wizard", "Eagle", 
  "Warrior", "Earth", "Mirror", "Storm", "Sun"
];

export const GALACTIC_TONES = [
  "Magnetic", "Lunar", "Electric", "Self-Existing", "Overtone", 
  "Rhythmic", "Resonant", "Galactic", "Solar", "Planetary", 
  "Spectral", "Crystal", "Cosmic"
];

// 0=Dragon(Red), 1=Wind(White), 2=Night(Blue), 3=Seed(Yellow) ... repeating pattern
export const SEAL_COLORS = [
  "text-red-500",    // Dragon
  "text-white",      // Wind
  "text-blue-400",   // Night
  "text-yellow-400", // Seed
  "text-red-500",    // Serpent
  "text-white",      // Worldbridger
  "text-blue-400",   // Hand
  "text-yellow-400", // Star
  "text-red-500",    // Moon
  "text-white",      // Dog
  "text-blue-400",   // Monkey
  "text-yellow-400", // Human
  "text-red-500",    // Skywalker
  "text-white",      // Wizard
  "text-blue-400",   // Eagle
  "text-yellow-400", // Warrior
  "text-red-500",    // Earth
  "text-white",      // Mirror
  "text-blue-400",   // Storm
  "text-yellow-400"  // Sun
];

// 52 Galactic Activation Portals (GAP Days)
export const GAP_KIN_NUMBERS = [
  1, 20, 22, 39, 43, 50, 51, 58, 64, 69, 72, 77, 79, 85, 88, 93, 96, 
  106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 
  146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 
  165, 168, 173, 176, 182, 184, 189, 192, 197, 203, 210, 211, 218, 
  239, 241, 260
];

// Frequency settings for the 7 radial plasmas.
//
// HONESTY NOTE: these frequencies are Bryan's chosen mapping, assembled
// from solfeggio-adjacent and reference tones (144 / 174 / 528 / 256 /
// 432 / 639 / 396 Hz) matched to each plasma's quality. They are NOT
// traditional Dreamspell frequencies — the Dreamspell system assigns no
// Hz values to the plasmas. The rationale per plasma is recorded in each
// entry so the mapping is a stated choice, not an implied tradition.
export const PLASMA_FREQUENCIES = [
  { base: 144, type: 'sine', detune: 2, label: "Target (Grounding)", rationale: "144 Hz — low, steady reference tone for aiming attention" },    // Dali
  { base: 174, type: 'sine', detune: 3, label: "Flow (Fluidity)", rationale: "174 Hz — solfeggio-adjacent tone associated with easing tension" },       // Seli
  { base: 528, type: 'sine', detune: 4, label: "Pacify (Healing)", rationale: "528 Hz — the best-known solfeggio tone, used here for pacifying" },      // Gamma
  { base: 256, type: 'triangle', detune: 2, label: "Establish (Foundation)", rationale: "256 Hz — scientific-pitch middle C (2^8), a foundation tone" }, // Kali
  { base: 432, type: 'sine', detune: 3, label: "Release (Universal)", rationale: "432 Hz — alternative tuning reference, used here for release" },   // Alpha
  { base: 639, type: 'sine', detune: 5, label: "Purify (Connection)", rationale: "639 Hz — solfeggio-adjacent tone associated with connection" },   // Limi
  { base: 396, type: 'sawtooth', detune: 2, label: "Discharge (Liberation)", rationale: "396 Hz — solfeggio-adjacent tone associated with liberation; fifth added in engine" }  // Silio (Actually handled as chord in engine)
];


// Explicit seal colour names. Previously the colour name was derived by
// parsing Tailwind class strings ("text-red-500" -> "Red"), which broke
// silently if a class changed. Colour is data; keep it as data.
export const SEAL_COLOR_NAMES = [
  "Red", "White", "Blue", "Yellow",
  "Red", "White", "Blue", "Yellow",
  "Red", "White", "Blue", "Yellow",
  "Red", "White", "Blue", "Yellow",
  "Red", "White", "Blue", "Yellow"
];

// Seal-specific action lines for the deterministic oracle reading.
// Each names the seal's own work — no generic wellness advice.
export const SEAL_ACTIONS = [
  "Nurture the root: feed one living thing before you feed any ambition.",          // Dragon
  "Clear the channel: say the true sentence once, then stop talking.",              // Wind
  "Enter the dark on purpose: sit with the unanswered question, do not fill it.",   // Night
  "Plant exactly one seed today and mark where you planted it.",                     // Seed
  "Shed one skin: drop the habit your body already knows is dead.",                 // Serpent
  "Release one grip on the past; the bridge only carries what you let go of.",       // Worldbridger
  "Use your hands: repair, build or finish one physical thing.",                     // Hand
  "Make it beautiful on purpose — elegance is the instruction, not decoration.",     // Star
  "Follow the water: notice what you actually feel before you decide anything.",     // Moon
  "Be loyal in one concrete act; love that costs nothing proves nothing.",           // Dog
  "Play with the problem until it shows you its loose thread.",                      // Monkey
  "Choose freely and own the choice; no one is coming to authorise you.",            // Human
  "Step outside the routine route — explore one unfamiliar space, inner or outer.", // Skywalker
  "Receptivity is the work: listen longer than feels efficient.",                    // Wizard
  "Rise above the detail and name the pattern you are actually inside.",             // Eagle
  "Ask the hard question you have been circling; intelligence is the weapon.",       // Warrior
  "Sync with the ground: walk, touch earth, let the body set the tempo.",            // Earth
  "Look in the mirror without flinching; reflect, do not distort.",                  // Mirror
  "Discharge static: move the charge through the body before it moves you.",         // Storm
  "Shine without apology: put the finished thing where light can reach it."          // Sun
];

// Tone lines for the noosphere side of the reading: how the day's energy
// wants to move, by galactic tone (1-13).
export const TONE_LINES = [
  "Magnetic: unify — one purpose, named plainly, gathers the day around it.",
  "Lunar: polarise — name both poles honestly; the tension is the information.",
  "Electric: activate — bond the idea to a person, a place, a first step.",
  "Self-Existing: define the form — measure it, bound it, give it edges.",
  "Overtone: empower — take command of the one thing that is actually yours.",
  "Rhythmic: organise — balance the load before adding anything to it.",
  "Resonant: attune — channel first, act second; inspiration is a frequency.",
  "Galactic: harmonise — model the integrity you keep asking the world for.",
  "Solar: realise — pulse the intention into visible, finished form.",
  "Planetary: perfect — manifest it fully or admit it is still a draft.",
  "Spectral: dissolve — release the structure that has finished its work.",
  "Crystal: dedicate — cooperate; universalise what you know by sharing it.",
  "Cosmic: endure — transcend the cycle by completing it, not escaping it."
];
