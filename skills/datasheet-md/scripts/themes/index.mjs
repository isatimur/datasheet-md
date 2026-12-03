// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import silicon from './silicon.mjs';
import hazard from './hazard.mjs';
import clinic from './clinic.mjs';
import trail from './trail.mjs';
import studio from './studio.mjs';

export const THEMES = Object.fromEntries([silicon, hazard, clinic, trail, studio].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'silicon';
