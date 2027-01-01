export type SceneFormat = 'narrative' | 'spread' | 'choice' | 'dialogue' | 'camp';

export type ScreenMode = 'library' | 'menu' | 'playing';

export type FontFamilySetting = 'serif' | 'sans';
export type ContrastSetting = 'obsidian' | 'sepia' | 'high';
export type WidthSetting = 'narrow' | 'standard' | 'wide';

export interface GameSettings {
  musicVolume: number;       // 0..1
  sfxVolume: number;         // 0..1
  fontSize: number;          // 16..24 (px)
  lineHeight: number;        // 1.55..1.95
  fontFamily: FontFamilySetting;
  contrast: ContrastSetting;
  readingWidth: WidthSetting;
  particlesEnabled: boolean;
  bgMotionEnabled: boolean;
  textRevealEnabled: boolean;
}

export interface AssetManifest {
  places: Record<string, string>;
  portraits: Record<
    string,
    {
      src: string;
      name: string;
      role: string;
    }
  >;
  music: Record<string, string>;
}

export interface StoryChoice {
  index: number;
  text: string;
  lockedReason?: string;
  isContinue: boolean;
}

export type BookTheme = 'inferno' | 'octave' | 'descent' | 'nav' | 'cobalt';

export type CodexCategory = 'world' | 'faction' | 'place' | 'rune';

export interface StorySceneState {
  format: SceneFormat;
  paragraphs: string[];
  choices: StoryChoice[];
  bgKey: string;
  musicKey: string;
  portraitKey?: string;
  speaker?: string;
  speakerRole?: string;
  spreadTitle?: string;
  spreadSubtitle?: string;
  toast?: string;
  canEnd?: boolean;

  // Переменные из Ink (общие и книжные)
  body: number;
  ashMind: number;
  chapterTitle: string;
  locationName: string;
  levelNum: number;
  runes: Record<string, boolean>;
  factions: Record<string, number>;
  codexUnlocked: string[];
  extraStats?: Record<string, number>;
}

export interface SaveSlot {
  id: string;
  label: string;
  isAuto?: boolean;
  timestamp: number;
  chapterTitle: string;
  locationName: string;
  levelNum: number;
  snippet: string;
  bgKey: string;
  inkState: string;
  sceneSnapshot?: StorySceneState;
}

export interface RuneDefinition {
  id: string;
  varName: string;
  symbol: string;
  name: string;
  origin: string;
  gift: string;
  cost: string;
}

export interface FactionDefinition {
  id: string;
  varName: string;
  name: string;
  leader: string;
  description: string;
  isDebt?: boolean;
}

export interface CodexEntry {
  id: string;
  category: CodexCategory;
  title: string;
  subtitle: string;
  body: string;
}
