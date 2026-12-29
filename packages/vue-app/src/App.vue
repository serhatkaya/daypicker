<script setup lang="ts">
import { SkDaypicker, type DPDay } from '@serhatkaya/daypicker-vue';
import { ref, computed } from 'vue';

const language = ref('en');
const day = ref(1);
const now = new Date();
const date = computed(() => new Date(now.getFullYear(), now.getMonth(), day.value));
function select(event: CustomEvent<DPDay>) {
  day.value = event.detail.day;
}
</script>

<template>
  <div class="toolbar">
    <div><small>SELECTED DATE</small><br><output aria-live="polite">{{ date.toLocaleDateString(language, { dateStyle: 'long' }) }}</output></div>
    <select aria-label="Language" v-model="language" @change="day = 1">
      <option value="en">English</option>
      <option value="tr">Türkçe</option>
      <option value="fr">Français</option>
      <option value="de">Deutsch</option>
    </select>
  </div>
  <SkDaypicker :language="language" @selected="select" />
  <p>Drag the timeline or select a day</p>
</template>
