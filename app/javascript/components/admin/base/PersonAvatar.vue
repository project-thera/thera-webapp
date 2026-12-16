<template>
  <span
    aria-hidden="true"
    class="avatar"
    :class="`tone-${Number(person.id) % 6}`"
    :style="{ width: `${size}px`, height: `${size}px`, fontSize: `${size * 0.35}px` }"
  >{{ initials }}</span>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  person: { type: Object, required: true },
  size: { type: Number, default: 40 }
});
const initials = computed(() => {
  const names = (props.person.fullname || props.person.username || "").trim().split(/\s+/);
  const last = names.length > 1 ? names[names.length - 1][0] : "";
  return (names[0].charAt(0) + last).toUpperCase();
});
</script>

<style scoped>
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  background: var(--tint);
  color: var(--ocean);
  font-weight: 900;
  border-radius: 50%;
}
.tone-1 { background: #ffecd7; color: #914611 }
.tone-2 { background: #ece7ff; color: #5d429c }
.tone-3 { background: #ddedff; color: #275c93 }
.tone-4 { background: #e0f3e6; color: #2a6d50 }
.tone-5 { background: #fce5ed; color: #983956 }
</style>
