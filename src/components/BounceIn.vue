<template>
  <div class="item" :class="{ isActive: cond }">
    <slot />
  </div>
</template>

<script setup>
import { watch } from 'vue'

const emit = defineEmits(['before-enter'])

const props = defineProps({
  cond: { type: Boolean, default: false },
  delay: { type: Number, default: 50 }, // ms
})

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// trigger when cond changes from false to true, including the initial true state
watch(
  () => props.cond,
  async (newVal, oldVal) => {
    if (!oldVal && newVal) {
      if (props.delay > 0) await sleep(props.delay)
      emit('before-enter')
    }
  }
)
</script>

<style scoped>
.item {
  --ease-bounce: cubic-bezier(.34,1.56,.64,1);
  opacity: 0;
  translate: 0 90%;
  scale: 0.9;
}
.item.isActive {
  opacity: 1;
  translate: 0;
  scale: 1;
  transition:
    opacity 0.6s ease-out,
    translate 0.6s var(--ease-bounce),
    scale 0.4s ease-out;
}
</style>
