import { LOCATIONS, HOOKS, THREATS, COMPLICATIONS,CLUES, DIFFICULTY_CONFIG, NPCS } from '../assets/data/gameData';
import type { Difficulty, Investigation } from '../types';

export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const getRandomElement = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

export const generateInvestigation = (difficulty: Difficulty): Investigation => {
  const settings = DIFFICULTY_CONFIG[difficulty];
   
  return {
    location: getRandomElement(LOCATIONS),
    hook: getRandomElement(HOOKS),
    threats: shuffleArray(THREATS).slice(0, settings.threatCount),
    npcs: shuffleArray(NPCS).slice(0, settings.npcCount),
    complications: shuffleArray(COMPLICATIONS).slice(0, settings.complicationCount),
    clues: shuffleArray(CLUES).slice(0, settings.clueCount)
  };
};