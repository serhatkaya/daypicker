import { describe, expect, it } from 'vitest';
import { DPMode } from '../../types/types.i';
import { getDays } from '../../utils/utils';

describe('DayPicker dates', () => {
  it('includes leap days and both endpoints without changing the start date', () => {
    const start = new Date(2024, 1, 28);
    const days = getDays({
      mode: DPMode.CUSTOM, language: 'en',
      customDate: { start, end: new Date(2024, 2, 1) },
    });
    expect(days.map(d => d.day)).toEqual([28, 29, 1]);
    expect(start.getDate()).toBe(28);
  });

  it('starts the current month at today when requested', () => {
    const days = getDays({ mode: DPMode.CURRENT_MONTH, language: 'en', startFromToday: true });
    expect(days[0].day).toBe(new Date().getDate());
  });
});
