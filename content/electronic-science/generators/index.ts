// Number problems for every lesson: the method stays, the values are fresh, and code computes the answer.
// To add some for a lesson, open the file of its unit.
import { problems as firstLessons } from './first-lessons.ts';
import { problems as basics } from './basics.ts';
import { problems as semiconductorDevices } from './semiconductor-devices.ts';
import { problems as icFabrication } from './ic-fabrication.ts';
import { problems as circuitsAndSignals } from './circuits-and-signals.ts';
import { problems as analogElectronics } from './analog-electronics.ts';
import { problems as digitalElectronics } from './digital-electronics.ts';
import { problems as processors } from './processors.ts';
import { problems as electromagnetics } from './electromagnetics.ts';
import { problems as communication } from './communication.ts';
import { problems as powerAndControl } from './power-and-control.ts';
import { problems as instrumentation } from './instrumentation.ts';
import { problems as paper1 } from './paper-1.ts';
import type { ProblemSet } from './kit.ts';

export { problems as mockProblems } from './mock-exams.ts';

export const generators: ProblemSet = {
  ...firstLessons,
  ...basics,
  ...semiconductorDevices,
  ...icFabrication,
  ...circuitsAndSignals,
  ...analogElectronics,
  ...digitalElectronics,
  ...processors,
  ...electromagnetics,
  ...communication,
  ...powerAndControl,
  ...instrumentation,
  ...paper1,
};
