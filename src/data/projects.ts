// Project data, ported verbatim from the legacy page (v1-legacy).
// Becomes an Astro content collection in Phase 2.

export type Engine = 'cpp' | 'blueprint' | 'unity';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Spotlight {
  slug: string;
  title: string;
  label: string;
  image: { src: string; alt: string };
  summary: string;
  features: string[];
  tags: string[];
  gallery: GalleryImage[];
}

export interface Project {
  slug: string;
  title: string;
  badge: string;
  engine: Engine;
  image?: { src: string; alt: string };
  /** Text shown in place of an image when no capture exists yet. */
  placeholder?: string;
  summary: string;
  tags: string[];
  github?: string;
}

export const spotlight: Spotlight = {
  slug: 'virudhunagar-2089',
  title: 'Virudhunagar 2089',
  label: 'Spotlight · C++ · UE 5.7',
  image: {
    src: '/images/vn_night.jpg',
    alt: 'Virudhunagar 2089: player at the temple junction at night',
  },
  summary:
    "A sci-fi action RPG set in a 3D recreation of the real town of Virudhunagar, Tamil Nadu. The town's roads, railway, buildings, landmarks and terrain were generated from OpenStreetMap and satellite elevation data (Copernicus DEM / SRTM).",
  features: [
    'Playable vertical slice: the full mission "Static on the Line"',
    'Branching dialogue, shop, inventory, XP, levelling and augments',
    'Drivable vehicle with crash damage, a minimap and an objective HUD',
    'Enemy AI encounters on a runtime navmesh, pistol and melee combat',
    'Save/load, checkpoints, respawn and a day/night switch',
  ],
  tags: ['C++', 'World Building', 'GIS Data', 'AI', 'UI/HUD', 'Open World'],
  gallery: [
    {
      src: '/images/vn_town.jpg',
      alt: 'Whole-town view generated from map data',
      caption: 'Whole town built from OpenStreetMap + elevation data',
    },
    {
      src: '/images/vn_dialogue.jpg',
      alt: 'Dialogue with an NPC',
      caption: 'Branching dialogue with mission NPCs',
    },
    {
      src: '/images/vn_vehicle.jpg',
      alt: 'Vehicle with HUD and minimap',
      caption: 'Driving, minimap and objective HUD',
    },
  ],
};

export const mainProjects: Project[] = [
  {
    slug: 'shooter-sam',
    title: 'Shooter Sam',
    badge: 'C++ · UE 5.6',
    engine: 'cpp',
    image: { src: '/images/shootersam.jpg', alt: 'Shooter Sam' },
    summary:
      'Third-person action shooter with a custom C++ character, gun and health/combat system. Enemy AI uses custom Behavior Tree services and tasks to track the player, detect line of sight and shoot.',
    tags: ['C++', 'Behavior Trees', 'Enemy AI', 'HUD'],
    github: 'https://github.com/charandev0607/ShooterSam',
  },
  {
    slug: 'dungeon-escape',
    title: 'Dungeon Escape',
    badge: 'C++ · UE 5.6',
    engine: 'cpp',
    image: { src: '/images/dungeonescape.jpg', alt: 'Dungeon Escape' },
    summary:
      'First-person puzzle game in a medieval dungeon. I wrote reusable C++ components for triggers, moving walls and doors, locks and collectable keys to build the escape puzzles.',
    tags: ['C++', 'Components', 'Puzzle', 'Level Design'],
    github: 'https://github.com/charandev0607/DungeonEscape',
  },
  {
    slug: 'mars-marine',
    title: 'Mars Marine',
    badge: 'Blueprint · UE 5.7',
    engine: 'blueprint',
    image: { src: '/images/marsmarine.jpg', alt: 'Mars Marine' },
    summary:
      'Sci-fi shooter on the surface of Mars. Fight waves of aliens using Enhanced Input controls, sprint, health pickups, mission areas, Niagara effects and a HUD with character portraits.',
    tags: ['Blueprints', 'Enhanced Input', 'AI Enemies', 'Niagara'],
  },
  {
    slug: 'crystal-cavern',
    title: 'Crystal Cavern',
    badge: 'Blueprint · UE 5.7',
    engine: 'blueprint',
    image: { src: '/images/crystalcavern.jpg', alt: 'Crystal Cavern' },
    summary:
      'Collectible platformer where you pilot a drill tank through a cavern. Collect crystals, dodge cannon fire, and reach the exit. Has checkpoints, restart and win triggers, and a Blueprint-driven HUD.',
    tags: ['Blueprints', 'Platformer', 'Collectibles', 'HUD'],
  },
  {
    slug: 'star-wars-fan-project',
    title: 'Star Wars Fan Project',
    badge: 'Blueprint · UE 5.7',
    engine: 'blueprint',
    image: { src: '/images/starwars.jpg', alt: 'Star Wars fan project' },
    summary:
      'Non-commercial first-person fan project with a spaceship hangar level, stormtroopers, blasters, a TIE fighter and a Lambda shuttle. A study in sci-fi environment art, lighting and FPS gameplay.',
    tags: ['Blueprints', 'FPS', 'Environment', 'Lighting'],
  },
];

export const otherProjects: Project[] = [
  {
    slug: 'dont-look-back',
    title: "Don't Look Back",
    badge: 'C++ · Android',
    engine: 'cpp',
    placeholder: "DON'T\nLOOK BACK",
    summary:
      'Mobile horror game for Android, written in C++. A stalker AI hunts you through a house, and story and storm "director" systems control the pacing. Touch controls and packaged Play Store builds.',
    tags: ['C++', 'Android', 'Horror', 'AI'],
  },
  {
    slug: 'marble-run',
    title: 'Marble Run',
    badge: 'Blueprint · UE 5.5',
    engine: 'blueprint',
    image: { src: '/images/marblerun.jpg', alt: 'Marble Run' },
    summary:
      'Physics-based rolling ball platformer. Guide the marble through a neon maze of pegs and obstacles to the goal.',
    tags: ['Blueprints', 'Physics', 'UE 5.5'],
  },
];

export const unityProjects = {
  heading: 'Also in Unity 6 (C#):',
  items: [
    { title: 'Obstacle Dodge', note: 'procedurally spawned obstacles' },
    { title: 'Rocket Boost', note: 'physics landing with fuel and level progression' },
    { title: 'Galaxy Strike', note: 'wave-based space shooter with scoring and UI' },
  ],
};
