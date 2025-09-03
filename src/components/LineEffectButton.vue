<template>
  <button @click="onClick" class="btn btn-border"><slot /></button>
</template>

<script setup>
const emit = defineEmits(["onClick"]);
const onClick = () => emit("onClick");
</script>

<style scoped>
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 20px;
  background: transparent;
  cursor: pointer;
  border-radius: 0;
}

.btn-border::before,
.btn-border::after {
  content: "";
  position: absolute;
  inset: 0; /* 要素全体を覆う */
  pointer-events: none;
  transition: 0.3s;
}

.btn-border::before {
  background: linear-gradient(currentColor, currentColor) top left / 100% 2px
      no-repeat,
    linear-gradient(currentColor, currentColor) bottom right / 100% 2px
      no-repeat;
}

.btn-border::after {
  background: linear-gradient(currentColor, currentColor) top left / 2px 100%
      no-repeat,
    linear-gradient(currentColor, currentColor) bottom right / 2px 100%
      no-repeat;
}

.btn-border:hover::before {
  background-size: 0 2px, 0 2px;
}
.btn-border:hover::after {
  background-size: 2px 0, 2px 0;
  box-shadow: 2px 4px 8px rgba(0, 0, 0, 0.3);
}
</style>
