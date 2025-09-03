<template>
  <section id="projects" ref="refProj">
    <v-container class="my-16" max-width="1280">
      <BounceIn :cond="stage > 1" @before-enter="nextStage" :delay="300">
        <h2 class="text-h5 text-sm-h4 font-weight-bold text-center mb-8">Projects</h2>
      </BounceIn>

      <v-row dense justify="center">
        <v-col cols="12" v-for="(project, index) in projects" :key="index">
          <BounceIn
            :cond="stage > index + 2"
            @before-enter="nextStage"
            :delay="70 * (index + 1) * (index + 1) * 1"
          >
            <Project
              :src="project.image"
              :title="project.title"
              :body="project.description"
              :skills="project.skills"
              :link="project.link"
            />
          </BounceIn>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useStage } from "@/composable/useStage";
import BounceIn from "@/components/BounceIn.vue";
import Project from "@/components/Project.vue";
import { setObserve, unSetObserve } from "@/utils/observer";
import portfolioImg from "@/assets/portfolio.png";
import fridgeCheckerImg from "@/assets/fridgeChecker.png";
import hubImg from "@/assets/HUB.png";

const { stage, nextStage, resetStage } = useStage();
const refProj = ref();

onMounted(() => {
  setObserve(refProj.value, {
    onEnter: () => {
      nextStage();
    },
    onLeave: () => {
      resetStage();
    },
    options: { root: null, rootMargin: "0px", threshold: 0.8 },
  });
});

onBeforeUnmount(() => {
  if (refProj.value) unSetObserve(refProj.value);
});
const projects = [
  {
    title: "Community Learning HUB",
    description:
      "Community Learning HUB is a nationwide digital learning platform in Canada that provides free, interactive life-skills education for youth and facilitators. I built responsive UI/UX for learning modules, progress tracking, and facilitator dashboards.",
    image: hubImg,
    link: "https://www.communitylearninghub.ca/",
    skills: [
      "HTML",
      "Javascript",
      "CSS",
      "Node.js",
      "Vue",
      "AWS",
      "EC2",
    ],
  },
  {
    title: "FridgeChecker",
    description:
      "A fullstack app to manage your fridge inventory, expiration tracking, and recipe suggestions. Built with Vue 3 and Spring Boot.",
    image: fridgeCheckerImg,
    link: "https://jakesewai.online",
    skills: [
      "Vue",
      "Spring Boot",
      "HTML",
      "Pinia",
      "Javascript",
      "Docker",
      "AWS",
      "EC2",
      "PostgreSQL",
    ],
  },
  {
    title: "Portfolio Site",
    description:
      "This very portfolio you’re looking at! Built with Vue 3, Vuetify, and hosted on AWS Amplify.",
    image: portfolioImg,
    link: "https://jakesewai.com",
    skills: [
      "Vue",
      "HTML",
      "CSS",
      "Javascript",
      "AWS",
      "Amplify",
      "Vuetify",
    ],
  },
];
</script>

<style scoped>
#projects {
  background-color: #ffffff;
  padding-top: 64px;
  padding-bottom: 64px;
}
</style>
