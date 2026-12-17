// One card per thing a recruiter needs, in reading order. The cards behind the front one are what comes next.

export type Chapter = 'about' | 'work' | 'play' | 'contact';

export interface Card {
  id: string; // a layer id
  art: string;
  chapter: Chapter;
  /** Printed on the top edge, the part that shows while the card waits in the stack. */
  tab: string;
  ink: string;
  /** The card's own color, behind the tab so artwork cannot run into the name. */
  ground: string;
}

export const cards: Card[] = [
  { id: 'about', art: 'name', chapter: 'about', tab: 'About', ink: '#fff', ground: '#1636ff' },
  { id: 'ajaia', art: 'ajaia', chapter: 'work', tab: 'Ajaia', ink: '#97c2f8', ground: '#001244' },
  { id: 'nao', art: 'portal', chapter: 'work', tab: 'Nao Medical', ink: '#06261f', ground: '#12b886' },
  { id: 'seamtell', art: 'seamtell', chapter: 'work', tab: 'Seamtell', ink: '#c8f55a', ground: '#101410' },
  { id: 'telemetrix', art: 'telemetrix', chapter: 'work', tab: 'Telemetrix', ink: '#071b7e', ground: '#59c1cd' },
  { id: 'mok', art: 'mok', chapter: 'work', tab: 'Mok Sports', ink: '#1f0633', ground: '#ab67d6' },
  { id: 'viatris', art: 'viatris', chapter: 'work', tab: 'Viatris', ink: '#f1cb14', ground: '#2a276e' },
  { id: 'cmu', art: 'cmu', chapter: 'work', tab: 'Carnegie Mellon', ink: '#fff', ground: '#c41230' },
  { id: 'landed', art: 'landed', chapter: 'play', tab: 'Landed', ink: '#fff', ground: '#0b0c0e' },
  { id: 'bee', art: 'bee', chapter: 'play', tab: 'Flying Bees', ink: '#082b3f', ground: '#63c7ff' },
  { id: 'beyond', art: 'buggy', chapter: 'play', tab: 'SigEp & Buggy', ink: '#151515', ground: '#ffd12e' },
  { id: 'contact', art: 'envelope', chapter: 'contact', tab: 'Say hi', ink: '#260600', ground: '#ff3b1f' },
];

export const gallery: Record<string, string[]> = {
  beyond: ['chair', 'hoops', 'baseball', 'golf', 'vinyl', 'warriors'],
};
