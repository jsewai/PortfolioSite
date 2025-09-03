<template>
  <section id="skills" ref="refSkill">
    <v-container class="my-16 d-flex justify-center direction-row align-center" :style="{minHeight: '70vh'}">
      <div>
        <BounceIn :cond="stage > 1" @before-enter="nextStage" :delay="300">
          <h2 class="text-h5 text-sm-h4 font-weight-bold text-center mb-8">Skills</h2>
        </BounceIn>
        <v-row justify="center" align="center" class="text-center">
          <v-col cols="12" md="8">
            <div class="d-flex flex-wrap justify-center gap-4">
              <BounceIn
                v-for="(skill, index) in skills"
                :cond="stage > index + 2"
                @before-enter="nextStage"
                :delay="70 * (index + 1) * (index + 1) * 0.015"
                :key="index"
              >
                <img :src="skill.image" :alt="skill.alt" class="skill-icon my-4 mx-2"
                :style="{ width: smAndDown ? '50px' : '80px', height: smAndDown ? '50px' : '80px' }"
>
                <h4>{{ skill.alt }}</h4>
                </img>
              </BounceIn>
            </div>
          </v-col>
        </v-row>
      </div>
    </v-container>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useStage } from "@/composable/useStage";
import BounceIn from "@/components/BounceIn.vue";
import { setObserve, unSetObserve } from "@/utils/observer";
import { useDisplay } from 'vuetify'

import djangoLogoPositive from "@/assets/django-logo-positive.png";
import GitHub_Invertocat_Dark from "@/assets/GitHub_Invertocat_Dark.png";
import Javalogo from "@/assets/Javalogo.png";
import JavaScriptLogo from "@/assets/JavaScript-logo.png";
import Nginx_logo from "@/assets/Nginx_logo.png";
import Pinialogo from "@/assets/Pinialogo.svg";
import postgresLogo from "@/assets/postgresLogo.png";
import ReactIcon from "@/assets/React-icon.png";
import springLogo from "@/assets/springLogo.svg";
import viteIcon from "@/assets/vite.svg";
import vuetifyIcon from "@/assets/vuetify.png";
import gitIcon from "@/assets/git.png";
import dockerBarkBlue from "@/assets/docker-mark-blue.png";
import vueIcon from "@/assets/vue.svg";

const { stage, nextStage, resetStage } = useStage();
const refSkill = ref();
const { smAndDown } = useDisplay()

onMounted(() => {
  setObserve(refSkill.value, {
    onEnter: () => {
      nextStage();
    },
    onLeave: () => {
      resetStage();
    },
  });
});

onBeforeUnmount(() => {
  if (refSkill.value) unSetObserve(refSkill.value);
});

const skills = [
  {
    image: JavaScriptLogo,
    alt: 'JavaScript'
  },
  {
    image: viteIcon,
    alt: 'Vite'
  },
  {
    image: vueIcon,
    alt: 'Vue.js'
  },
  {
    image: vuetifyIcon,
    alt: 'Vuetify'
  },
  {
    image: Pinialogo,
    alt: 'Pinia'
  },
  {
    image: ReactIcon,
    alt: 'React.js'
  },
  {
    image: Javalogo,
    alt: 'Java'
  },
  {
    image: springLogo,
    alt: 'Spring Boot'
  },
  {
    image: postgresLogo,
    alt: 'postgreSQL'
  },
  {
    image: GitHub_Invertocat_Dark,
    alt: 'Github'
  },
  {
    image: Nginx_logo,
    alt: 'Nginx'
  },
  {
    image: gitIcon,
    alt: 'Git'
  },
  {
    image: djangoLogoPositive,
    alt: 'Django'
  },
  {
    image: dockerBarkBlue,
    alt: 'Docker'
  },
];
</script>

<style scoped>
#skills {
  background-color: #f5f5f5;
  padding-top: 64px;
  padding-bottom: 64px;
}

.skill-icon {
  object-fit: contain;
  display: inline-block;
}

.gap-4 {
  gap: 1rem;
}
</style>
