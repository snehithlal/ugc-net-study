// All diagrams by name. A lesson shows one with {{fig:name}}.
// Each file holds the diagrams of one unit, so look there first when you want to change one.
import type { Figures } from './kit.ts';
import { figures as basics } from './basics.ts';
import { figures as paper1 } from './paper-1.ts';
import { figures as instrumentation } from './instrumentation.ts';
import { figures as powerAndControl } from './power-and-control.ts';
import { figures as communication } from './communication.ts';
import { figures as electromagnetics } from './electromagnetics.ts';
import { figures as processors } from './processors.ts';
import { figures as digitalElectronics } from './digital-electronics.ts';
import { figures as analogElectronics } from './analog-electronics.ts';
import { figures as circuitsAndSignals } from './circuits-and-signals.ts';
import { figures as icFabrication } from './ic-fabrication.ts';
import { figures as semiconductorDevices } from './semiconductor-devices.ts';

export const figures: Figures = {
  ...basics,
  ...paper1,
  ...instrumentation,
  ...powerAndControl,
  ...communication,
  ...electromagnetics,
  ...processors,
  ...digitalElectronics,
  ...analogElectronics,
  ...circuitsAndSignals,
  ...icFabrication,
  ...semiconductorDevices,
};
