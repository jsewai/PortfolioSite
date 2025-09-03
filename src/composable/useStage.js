import { ref, onMounted, nextTick } from "vue";

export const useStage = () => {
  const stage = ref(0);

  const nextStage = () => {
    stage.value += 1;
  };

  const resetStage = () => {
    stage.value = 1;
  }

  onMounted(async () => {
    await nextTick()
    await setTimeout(1000);
    nextStage();
  });
  return { stage, nextStage, resetStage };
};
