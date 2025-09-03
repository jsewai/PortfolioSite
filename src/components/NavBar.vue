<template>
  <v-app-bar app flat color="transparent" class="elevation-0 pl-sm-15 pl-5 pr-sm-15 py-sm-5">
    <div class="d-flex align-center justify-space-between w-100">
      <h2 class="text-h5 font-weight-bold">Jake Sewai</h2>

      <!-- for desktop -->
      <div class="d-none d-md-flex">
        <v-btn
          v-for="(link, i) in navLinks"
          :key="i"
          variant="text"
          class="mx-2 text-h6 font-weight-bold"
          @click="scrollToSection(link.target)"
        >
          {{ link.label }}
        </v-btn>
      </div>

      <!-- for mobile -->
      <v-app-bar-nav-icon
        class="d-md-none"
        @click="drawer = !drawer"
      />
    </div>
  </v-app-bar>

  <!-- dropdown menu for mobile -->
  <v-navigation-drawer
    v-model="drawer"
    temporary
    location="right"
  >
    <v-list>
      <v-list-item
        v-for="(link, i) in navLinks"
        :key="i"
        @click="() => handleNav(link.target)"
      >
        <v-list-item-title>{{ link.label }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from "vue";

const drawer = ref(false);

const navLinks = [
  { label: "Home", target: "hero" },
  { label: "Skills", target: "skills" },
  { label: "Projects", target: "projects" },
  { label: "Contact", target: "contact" },
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const handleNav = (id) => {
  drawer.value = false;
  scrollToSection(id);
};
</script>

<style scoped>
.v-btn {
  text-transform: none;
}
</style>
