'use client';

import { defineCustomElement } from '@serhatkaya/daypicker-core/sk-daypicker';

export function defineCustomElements(_win?: Window, _options?: unknown) {
  defineCustomElement();
}

defineCustomElements();
export * from './components/stencil-generated';
export { DPMode } from '@serhatkaya/daypicker-core';
export type { DPOptions, DPDay, DPCustomDate } from '@serhatkaya/daypicker-core';
