export interface Location { name: string; desc: string; }
export interface Threat { name: string; element: string; desc: string; }
export interface NPC { name: string; role: string; trait: string; }

export interface Investigation {
  location: Location;
  hook: string;
  threats: Threat[];
  npcs: NPC[];
  complications: string[];
  clues: string[];
}
export type Difficulty = 'facil' | 'media' | 'dificil';