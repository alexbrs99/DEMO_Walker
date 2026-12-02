import type { ProgramId } from '../../types/program';
import { IMAGES, type OptimizedImage } from './manifest';

export const ASSETS: {
  jamesHero: OptimizedImage;
  jamesAbout: OptimizedImage;
  philosophyGym: OptimizedImage;
  programs: Record<ProgramId, OptimizedImage>;
} = {
  jamesHero: IMAGES.jamesHero,
  jamesAbout: IMAGES.jamesAbout,
  philosophyGym: IMAGES.philosophyGym,
  programs: {
    foundation: IMAGES.programFoundation,
    build: IMAGES.programBuild,
    perform: IMAGES.programPerform,
  },
};
