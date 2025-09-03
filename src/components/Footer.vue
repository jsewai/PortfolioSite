<template>
  <v-footer padless>
    <v-container class="text-center py-6">
      <p class="mb-2">© {{ new Date().getFullYear() }} Jake Sewai. All rights reserved.</p>
      <p class="mt-4 text-caption text-grey-darken-1">
        Built with Vue 3 + Vuetify · Deployed on AWS
      </p>
    </v-container>
  </v-footer>
</template>

<script setup>
</script>

<style scoped>
v-footer {
  background-color: #f0f0f0;
}
</style>
