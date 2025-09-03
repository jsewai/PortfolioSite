<template>
  <section id="contact">
    <v-container class="my-16" max-width="1280">
      <h2 class="text-h4 font-weight-bold text-center mb-8">Contact</h2>

      <v-row justify="center">
        <v-col cols="12" md="8">
          <v-form
            @submit.prevent="submitForm"
            ref="formRef"
            v-model="valid"
            class="elevation-2 py-9 px-5"
          >
            <v-text-field
              variant="outlined"
              bg-color="#F0F0F0"
              class="my-5"
              color="primary"
              v-model="form.name"
              label="Name"
              :rules="[rules.required]"
              required
            />

            <v-text-field
              variant="outlined"
              bg-color="#F0F0F0"
              class="my-5"
              color="primary"
              v-model="form.email"
              label="Email"
              type="email"
              :rules="[rules.required, rules.email]"
              required
            />

            <v-textarea
              variant="outlined"
              bg-color="#F0F0F0"
              class="my-5"
              color="primary"
              v-model="form.message"
              label="Message"
              :rules="[rules.required]"
              rows="9"
              required
            />

            <div class="d-flex justify-end">
              <v-btn
                color="primary"
                size="large"
                type="submit"
                class="mt-4"
                :disabled="!valid"
                ref="subBtn"
              >
                Send Message
              </v-btn>
            </div>
          </v-form>

          <div class="text-center mt-10">
            <p>You can also find me on:</p>
            <v-btn
              icon
              href="https://github.com/jsewai"
              target="_blank"
              class="mx-2"
            >
              <v-icon size="28">mdi-github</v-icon>
            </v-btn>

            <v-btn
              icon
              href="https://www.linkedin.com/in/jsewai"
              target="_blank"
              class="mx-2"
            >
              <v-icon size="28">mdi-linkedin</v-icon>
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { ref } from "vue";
import emailjs from "emailjs-com";

const formRef = ref(null);
const valid = ref(false);

const form = ref({
  name: "",
  email: "",
  message: "",
});

const rules = {
  required: (v) => !!v || "This field is required",
  email: (v) =>
    !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Invalid email address",
};


const submitForm = () => {
  if (!formRef.value?.validate()) return;
  console.log(`from_email is ${form.value.email}`)
  emailjs
    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.value.name,
        from_email: form.value.email,
        message: form.value.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(
      () => {
        alert("Thanks! Your message has been sent.");
        formRef.value?.reset();
        form.value = { name: "", email: "", message: "" };
      },
      (error) => {
        console.error("FAILED...", error);
        alert("Oops, something went wrong.");
      }
    );
};
</script>

<style scoped>
#contact {
  background-color: #f9f9f9;
  padding-top: 64px;
  padding-bottom: 64px;
}
</style>
