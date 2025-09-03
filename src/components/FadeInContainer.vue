<template>
  <div
    :class="['fade-wrapper', { 'is-visible': isVisible }]"
    :style="compStyles"
    @transitionend="onEnd"
  >
    <slot />
  </div>
</template>

<script setup>
import { computed, ref, watch, nextTick } from "vue";

const props = defineProps({
  show: { type: Boolean, default: false },
  duration: { type: Number, default: 1 },
});

const emit = defineEmits(["after-enter"]);

const compStyles = computed(() => ({
  "--duration": `${props.duration}s`,
}));

const isVisible = ref(false);

watch(
  () => props.show,
  async (val) => {
    if (val) {
      await nextTick(); 
      isVisible.value = true; 
    } else {
      isVisible.value = false;
    }
  },
  { immediate: true }
);

const onEnd = (e) => {
  if (isVisible.value && e.propertyName === "opacity") {
    emit("after-enter");
  }
};
</script>


<style scoped>
.fade-wrapper {
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--duration, 1s) ease,
              visibility 0s linear var(--duration, 1s);
}
.fade-wrapper.is-visible {
  opacity: 1;
  visibility: visible;
  transition: opacity var(--duration, 1s) ease;
}
</style>
