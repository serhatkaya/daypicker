# DayPicker for Vue 3.4.38+

![DayPicker swipe and date selection](https://raw.githubusercontent.com/serhatkaya/daypicker/main/image/readme/daypicker.gif)

```sh
npm install @serhatkaya/daypicker-vue
```

Import the component directly in your single-file component. Existing apps can keep using the SkDayPickerLib plugin.

```vue
<script setup lang="ts">
import { SkDaypicker, type DPDay } from '@serhatkaya/daypicker-vue';
import { ref } from 'vue';

const day = ref(0);
function select(event: CustomEvent<DPDay>) {
  day.value = event.detail.day;
}
</script>

<template>
  <SkDaypicker @selected="select" />
  <output>{{ day }}</output>
</template>
```

The default view shows the current month. Import DPMode and the DPDay, DPOptions and DPCustomDate types from the same package. See the [full API](https://github.com/serhatkaya/daypicker#properties).
