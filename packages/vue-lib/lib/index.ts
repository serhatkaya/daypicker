import type { DefineSetupFnComponent } from 'vue';
import type { JSX } from '@serhatkaya/daypicker-core';
import { SkDaypicker as GeneratedPicker } from './components';

// Keep optional router types out of the public component declaration.
export const SkDaypicker: DefineSetupFnComponent<JSX.SkDaypicker> = GeneratedPicker;

export * from './plugin';

export { DPMode } from '@serhatkaya/daypicker-core';
export type { DPOptions, DPDay, DPCustomDate } from '@serhatkaya/daypicker-core';
