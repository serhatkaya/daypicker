'use client';

import * as React from 'react';
import { createComponent, type EventName } from '@lit/react';
import type { DPDay } from '@serhatkaya/daypicker-core';
import { defineCustomElement, SkDaypicker as PickerElement } from '@serhatkaya/daypicker-core/sk-daypicker';

export function defineCustomElements(_win?: Window, _options?: unknown) {
  defineCustomElement();
}

defineCustomElements();
export const SkDaypicker = createComponent({
  react: React,
  tagName: 'sk-daypicker',
  elementClass: PickerElement,
  events: {
    onSelected: 'selected' as EventName<CustomEvent<DPDay>>,
    onNext: 'next' as EventName<CustomEvent<DPDay>>,
    onInit: 'init' as EventName<CustomEvent<void>>,
  },
});

export { DPMode } from '@serhatkaya/daypicker-core';
export type { DPOptions, DPDay, DPCustomDate } from '@serhatkaya/daypicker-core';
