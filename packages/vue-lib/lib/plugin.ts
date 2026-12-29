import { defineCustomElement } from '@serhatkaya/daypicker-core/sk-daypicker';
import type { Plugin } from 'vue';

defineCustomElement();
export const SkDayPickerLib: Plugin = { install: () => defineCustomElement() };
