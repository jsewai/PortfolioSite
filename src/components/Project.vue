<template>
  <v-container>
    <v-row align="stretch">
      <v-col cols="12" sm="6">
        <a
          v-if="props.link"
          class="image-wrapper linkable"
          :href="props.link"
          target="_blank"
          rel="noopener"
          aria-label="Open project page"
        >
          <img :src="props.src" :alt="props.title" />
          <div class="overlay">Go to page ↗</div>
        </a>
        <div v-else class="image-wrapper">
          <img :src="props.src" :alt="props.title" />
        </div>
      </v-col>

      <v-col cols="12" sm="6">
        <div class="description d-flex flex-column justify-space-between">
          <div class="mb-5">
            <h1>{{ props.title }}</h1>
            <p>{{ props.body }}</p>
          </div>
          <div class="skill-sets d-flex flex-wrap mx-n2">
            <div class="skills mx-2 my-1" v-for="skill in props.skills" :key="skill">
              <h4>{{ skill }}</h4>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const props = defineProps({
  src: String,
  title: String,
  body: String,
  skills: Array,
  link: String, // ← 追加
});
</script>

<style scoped>
.description { height: 100%; }

.skills {
  border: none;
  border-radius: 3px;
  white-space: nowrap;
  padding: .2em .5em;
  color: #666;
  background: #e0e0e0;
}

.image-wrapper {
  position: relative;           
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.image-wrapper img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.linkable { cursor: pointer; text-decoration: none; color: inherit; }

.overlay {
  pointer-events: none;
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-weight: 700;
  letter-spacing: .02em;
  background: rgba(0,0,0,.35);
  color: #fff;
  opacity: 0;
  transition: opacity .2s ease;
  font-size: clamp(14px, 2.2vw, 20px);
  text-transform: none;
  user-select: none;
}

@media (hover: hover) and (pointer: fine) {
  .linkable:hover .overlay,
  .linkable:focus-visible .overlay {
    opacity: 1;
  }
  .linkable:focus-visible {
    outline: 2px solid #1976d2;
    outline-offset: 2px;
  }
}
</style>
