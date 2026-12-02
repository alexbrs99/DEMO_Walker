import jamesHero from './james-hero.jpg';
import jamesAbout from './james-about.jpg';
import philosophyGym from './philosophy-gym.jpg';
import programFoundation from './program-foundation.jpg';
import programBuild from './program-build.jpg';
import programPerform from './program-perform.jpg';
import type { ProgramId } from '../../types/program';

export const ASSETS = {
  jamesHero,
  jamesAbout,
  philosophyGym,
  programs: {
    foundation: programFoundation,
    build: programBuild,
    perform: programPerform,
  } satisfies Record<ProgramId, string>,
} as const;
