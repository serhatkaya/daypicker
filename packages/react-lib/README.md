# DayPicker for React 18+

![DayPicker swipe and date selection](https://raw.githubusercontent.com/serhatkaya/daypicker/main/image/readme/daypicker.gif)

```sh
npm install @serhatkaya/daypicker-react
```

In Next.js App Router, add `"use client"` at the top of the file that handles selection.

```tsx
import { SkDaypicker } from '@serhatkaya/daypicker-react';
import { useState } from 'react';

export default function App() {
  const [day, setDay] = useState(0);
  return <>
    <SkDaypicker onSelected={event => setDay(event.detail.day)} />
    <output>{day}</output>
  </>;
}
```

The default view shows the current month. Import DPMode and the DPDay, DPOptions and DPCustomDate types from the same package. See the [full API](https://github.com/serhatkaya/daypicker#properties).
