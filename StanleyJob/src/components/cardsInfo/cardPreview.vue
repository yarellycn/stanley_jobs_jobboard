<template>
  <div class="cardContainer" @click="toggleExpand">
    <div class="cardInfo">
      <p class="jobTitle">Développeur</p>
      <div class="cardRightInfo">
        <a href="#" class="learnMore" @click.stop="toggleExpand">
          {{ isExpanded ? "Close" : "Learn more" }}
        </a>
        <a href="#" class="applybtn">Postulez</a>
        <p class="company">Amazon</p>
      </div>
    </div>

    <!-- Détails -->
    <transition name="expand">
      <div v-if="isExpanded" class="cardDetails">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi ea maxime quos in facilis eius minus ratione id quas iure repudiandae libero cum, mollitia laudantium rem aut sed provident necessitatibus.</p>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from "vue";
const isExpanded = ref(false);

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};
</script>

<style scoped>
.cardContainer {
  width: 90%;
  margin: 1em auto;
  padding: 1em;
  border: 7px solid #000;
  box-shadow: -5px 5px 0px 1px #000;
  border-radius: 0;
  background: #f5f5f5;
  transition: all 0.3s ease;
  cursor: pointer;
}

.cardInfo {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.jobTitle {
  font-size: 1.8rem;
}

.cardRightInfo {    
  display: flex;
  align-items: center;
  gap: 1em;
}

.learnMore {
  text-decoration: underline;
  text-decoration: none;
  color: var(--color1);
  cursor: pointer;
  font-size: 1.3em;
}

.applybtn {
    box-shadow: -5px 5px 0px 1px #000;
    background-color: var(--color3);
    padding: 0.4em 0.6em;
    border-radius: 0;
    text-align: center;
    color: #000;
    font-size: 1.2em;
}

.company{
    font-size: 2em;
}

.cardDetails {
  margin-top: 1em;
  padding: 1em 1em;
  border-top: 1px solid #ccc;
}

/* Animation */
.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
}
.expand-enter-to,
.expand-leave-from {
  opacity: 1;
  max-height: 300px;
}
</style>
