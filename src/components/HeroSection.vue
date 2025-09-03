<template>
  <section id="hero" class="d-flex align-center mt-n16 min-h-screen">
    <v-container class="text-center fluid" max-width="1280">
      <v-row class="w-100" align="center" justify="center">
        <v-col
          cols="12"
          sm="4"
          class="d-flex justify-center align-center mt-8"
        >
          <FadeInContainer
            :show="stage > 0"
            @after-enter="nextStage"
            class="d-flex justify-center aligin-center"
          >
            <v-avatar :size="$vuetify.display.smAndDown ? 150 : 250">
              <v-img :src="profilePhoto" alt="Jake profile" />
            </v-avatar>
          </FadeInContainer>
        </v-col>
        <v-col
          cols="12"
          sm="8"
          class="mx-auto text-center d-flex flex-column align-center justify-center"
        >
          <TypeEffect :show="stage > 1" :typeSpeed="1" @after-enter="nextStage">
            <h1 class="text-h5 my-sm-2 text-sm-h4 font-weight-bold">Hi, I'm Jake</h1>
          </TypeEffect>
          <TypeEffect :show="stage > 2" @after-enter="nextStage">
            <h2 class="text-h6 text-sm-h5">Fullstack Developer</h2>
          </TypeEffect>
          <TypeEffect :show="stage > 3" @after-enter="nextStage" :delay="0.5">
            <h2 class="text-subtitle-1 my-sm-1 text-sm-h5 mb-6">Vue3 + Spring Boot Enthusiast</h2>
          </TypeEffect>

          <FadeInContainer :show="stage > 4" @after-enter="nextStage">
            <p class="mb-3 text-left text-subtitle-2 text-sm-h6">
              I'm a passionate fullstack developer based in Canada 🇨🇦. I
              specialize in building modern web applications using
              <strong>Vue 3, Vuetify</strong>, and <strong>Spring Boot</strong>.
            </p>
          </FadeInContainer>
          <FadeInContainer
            :show="stage > 5"
            @after-enter="nextStage"
            class="mb-8"
          >
            <p class="text-left text-subtitle-2 text-sm-h6">
              I love building side projects, learning new technologies, and
              contributing to open source. In my free time, you'll probably find
              me playing baseball or writing code at a local café ☕️
            </p>
          </FadeInContainer>
          <FadeInContainer :show="stage > 6">
            <LineEffectButton @onClick="scrollToContact">
              Contact Me
            </LineEffectButton>
          </FadeInContainer>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import TypeEffect from "@/components/TypeEffect.vue";
import { computed, ref, onMounted } from "vue";
import { useStage } from "@/composable/useStage";
import LineEffectButton from "@/components/LineEffectButton.vue";
import FadeInContainer from "@/components/FadeInContainer.vue";
import profilePhoto from "@/assets/profilePhoto.jpeg";

const { stage, nextStage } = useStage();
const typeEffect = ref(null);
const textLength = ref(0);

const scrollToContact = () => {
  const el = document.getElementById("contact");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

onMounted(() => {
  if (typeEffect.value) {
    textLength.value = typeEffect.value.textContent.trim().length;
  }
});

const inlineStyle = computed(() => {
  const ch = textLength.value;
  return {
    "--ch": ch,
    "--typeSpeed": `${ch / 8}s`,
    "--delay": "1s",
  };
});
</script>

<style scoped>
#hero {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f5f5, #e3f2fd);
  padding: 2rem 1rem;
}
</style>
