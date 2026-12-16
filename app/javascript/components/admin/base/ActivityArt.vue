<template>
  <span class="art" :class="type" aria-hidden="true" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg v-if="type === 'speech' || type === 'blow'" viewBox="0 0 48 48">
      <use :href="`${activities}#${type}`" />
    </svg>
    <img v-else :src="mark" alt="" />
  </span>
</template>

<script setup>
import activities from "@/assets/brand/activities.svg";
import mark from "@/assets/brand/mark.svg";

defineProps({
  type: String,
  size: { type: Number, default: 48 }
});
</script>

<style scoped>
.art {
  display: inline-grid;
  place-items: center;
  flex: none;
  background: #e2f3ff;
  border-radius: 29%;
}
.blow { background: var(--tint) }
.speech { background: #ffecd7 }
svg { width: 68% }
img { width: 77% }
</style>
