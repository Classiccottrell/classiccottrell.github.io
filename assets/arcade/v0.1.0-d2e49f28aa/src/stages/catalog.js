import urbanJungle from '../../stages/urban-jungle.json' with { type: 'json' };
import jungleArcade from '../../stages/jungle-arcade.json' with { type: 'json' };
import coast from '../../stages/coastal.json' with { type: 'json' };
import { STAGE } from '../combat/data.js';
import { loadStage } from './loader.js';

export const STAGE2 = loadStage(urbanJungle);
export const STAGE3 = loadStage(jungleArcade);
export const LEVELS = [STAGE, STAGE2, STAGE3];
export const COASTAL = loadStage(coast);
