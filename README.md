# Portfolio Website

Link: [jakesewai.com](https://jakesewai.com)

## 🚀 Features
- Showcases my projects (FridgeChecker, Community App, etc.)
- Built with **Vue 3 (Vite) + Vuetify 3**
- Responsive design with animations
- Deployment with **Amplify**<br>

![Portfolio Screenshot](src/assets/portfolio.png)

### ✨ Animation Details

## 🎞️ Stage Animation
The portfolio uses a **stage-based animation system** to control timing of elements to be appeared on the screen:
- **Stage counter** – Controls which elements should be animated based on the current stage value.
- **Conditional rendering** – Components animate only when stage exceeds a certain threshold by using stage value, it can also be any conditional value by depending on the use case. <br>

### 🔑 Animation Helpers

- **`nextStage()`** – Increments the current stage state by `1`, moving to the next stage animation.  
- **`@after-enter` / `@before-enter`** – Transition event hooks triggered when an element’s enter animation finishes or starts, respectively.



Example)
```xml
<TypeEffect :show="stage > 1" :typeSpeed="1" @after-enter="nextStage">
  <h1 class="text-h5 my-sm-2 text-sm-h4 font-weight-bold">Hi, I'm Jake</h1>
</TypeEffect>
<TypeEffect :show="stage > 2" @after-enter="nextStage">
  <h2 class="text-h6 text-sm-h5">Fullstack Developer</h2>
</TypeEffect>
<TypeEffect :show="stage > 3" @after-enter="nextStage" :delay="0.5">
  <h2 class="text-subtitle-1 my-sm-1 text-sm-h5 mb-6">Vue3 + Spring Boot Enthusiast</h2>
</TypeEffect>
```



On Skills section, skill icons appear with a staggered animation.
The delay between icons is calculated as:
70 * (index + 1) * (index + 1) * 0.015
```xml
  <BounceIn
    v-for="(skill, index) in skills"
    :cond="stage > index + 2"
    @before-enter="nextStage"
    :delay="70 * (index + 1) * (index + 1) * 0.015"
    ...
  >
```
This quadratic delay makes the first icons appear quickly in sequence, while later icons appear more gradually, which creates an ease-out effect.
![Animation gif](docs/portfoliodemo.gif)


## 👤 About Me
I'm Jake Sewai, a full-stack developer specializing in **Java Spring Boot** and **Vue.js**.  
Based in Toronto, Canada, I am currently seeking backend and full-stack developer roles.


