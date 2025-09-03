<template>
  <JsxNode v-bind="$attrs" />
</template>

<script setup lang="jsx">
import { computed, ref, onMounted, nextTick, useSlots, cloneVNode } from "vue";
import { Transition } from "vue";

defineOptions({ inheritAttrs: false }); 
const slots = useSlots();
const typeEffect = ref(null);
const textLength = ref(0);

const emit = defineEmits(['after-enter']);

const props = defineProps({
  show: Boolean,
  delay: { type: Number, default: 0},
  typeSpeed: {
    default: 0
  }
});

const onAnimEnd = (e) => {
  // only listen for the end of its own animation
  if (e.target !== e.currentTarget) return;

  const name = (e.animationName || '').toLowerCase();
  // triger when 'kill'
  if (name.includes('kill')) {
    emit('after-enter');
  }
};

const inlineStyle = computed(() => {
  const ch = textLength.value;
  return {
    "--ch": ch,
    "--typeSpeed": `${props.typeSpeed < 1 ? ch / 12 : props.typeSpeed}s`,
    "--delay": `${props.delay}s`,
  };
});

const JsxNode = (p) => {
  const vnodes = slots.default?.() || [];
  const [rootNode] = vnodes;

  if (!rootNode)
    return (
      <div
        class="type-effect-container"
        ref={typeEffect}
        style={inlineStyle.value}
      />
    );

  // add class and animationed on the slot node
const enhanced = cloneVNode(rootNode, {
  class: [rootNode.props?.class, "typing-effect"],
  onWebkitAnimationEnd: onAnimEnd,  // iOS Safari
  onAnimationend: onAnimEnd,
});

  return (
    <Transition appear>
      <div
        class="type-effect-container"
        ref={typeEffect}
        style={inlineStyle.value}
        v-show={props.show}
      >
        {enhanced}
      </div>
    </Transition>
  );
};

onMounted(async () => {
  await nextTick();
  if (typeEffect.value) {
    textLength.value = (typeEffect.value.textContent || "").trim().length;
  }
});
</script>

<style scoped>
.type-effect-container {
  display: flex;
  justify-self: center;
  align-content: center;
}

:deep(.typing-effect) {
  width: calc(var(--ch) * 1ch);
  white-space: nowrap;
  overflow: hidden;
  padding-inline-end: 0.35ch;
  border-right: 3px solid currentColor;
  font-family: monospace;
  font-size: 2rem;

  /* infinite caret blinking, cleared after 3s with 'kill' */
  animation: typing var(--typeSpeed) steps(var(--ch)) forwards,
    caret 0.5s steps(var(--ch)) infinite,
    kill 0.001s linear calc(var(--typeSpeed) + var(--delay)) forwards; /* ←3秒後に一瞬で発火して固定 */
}

@keyframes typing {
  from {
    width: 0;
  }
}

@keyframes caret {
  50% {
    border-right-color: transparent;
  }
}

@keyframes kill {
  to {
    border-right-color: transparent; 
    border-right-width: 0;
    padding-inline-end: 0.35ch;      
    box-sizing: content-box;         
  }
}
</style>
