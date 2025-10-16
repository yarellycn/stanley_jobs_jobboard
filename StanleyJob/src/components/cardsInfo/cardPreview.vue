<template>
  <div class="cardContainer">
    <div class="cardInfo">
      <p class="jobTitle">{{ title }}</p>
      <div class="cardRightInfo">
        <a href="#" class="learnMore"
        @click.prevent="toggleExpand"
        :style ="{ color: isExpanded ? 'red' : 'black' }"
        >
          {{ isExpanded ? "Close" : "Learn more" }}
        </a>
        <a href="#" class="applybtn" @click.prevent="onApply">Apply</a>
        <p class="company">{{ company }}</p>
      </div>
    </div>

    <!-- Détails -->
    <transition name="expand">
      <div v-show="isExpanded" class="cardDetails">
        <p>{{ details }}</p>
        <p>Salaire : {{ salary }} €</p>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from "vue";

// define props for card details
const props = defineProps({
  id: Number,
  title: String,
  details: String,
  salary: [String, Number],
  company: String,
});

// expand div
const isExpanded = ref(false);
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

const applyJobs = defineEmits(['apply']);

const onApply = () => {
  if (!props.id) {
    return;
  }
  applyJobs("apply", props.id);
};
</script>

<style scoped>
.cardContainer {
  width: 90%;
  margin: 1em auto;
  padding: 1em;
  border: 7px solid #000;
  box-shadow: -5px 5px 0px 1px #000;
  border-radius: 0px;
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
  word-wrap: 20%;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
}

.cardRightInfo p {
  text-align: center;
  align-items: center;
  width: 120px;
}


.cardRightInfo a{
  text-align: center;
  align-items: center;
  width: 100px;
}

.learnMore {
  text-decoration: underline;
  text-decoration: none;
  color: var(--color1);
  cursor: pointer;
  font-size: 1.3em;
  transition:color 0.3s ease;
}

.applybtn {
    box-shadow: -5px 5px #000;
    background-color: var(--color3);
    padding: 0.4em 0.6em;
    border-radius: 0;
    text-align: center;
    color: #000;
    font-size: 1.2em;
    transition: all 0.3s;
}

.applybtn:hover {
 box-shadow: -3px 3px #000;
 transform: translate(-2px, 2px);
}

.applybtn:active {
 box-shadow: none;
 transform: translate(-5px, 5px);
}

.company {
  font-size: 2em;
}

.cardDetails {
  margin-top: 1em;
  padding: 1em;
  border-top: 1px solid #ccc;
}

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
  max-height: 600px;
}

.cardDetails p{
    font-size: 1.7em;
    margin-bottom: 0.5em;
  }

@media (min-width: 576px) and (max-width: 767px){

  .jobTitle {
    font-size: 1.5rem;
  }
  .company {
    font-size: 1.5rem;
  }

  .learnMore {
    font-size: 1.1em;
  }

  .cardDetails p{
    font-size: 1.3em;
    margin-bottom: 0.5em;
  }
}

@media (max-width: 575px) {
  .jobTitle {
    width: 30%;
    font-size: 1.3rem;
  }
  .company {
    width: 50%;
    font-size: 1.4rem;
  }
  .learnMore {
    gap: 1em;
    font-size: 1.2em;
  }
  .applybtn {
    font-size: 1em;
    padding: 0.2em 0.2em;
  }

  .cardDetails p{
    font-size: 1.3em;
    margin-bottom: 0.5em;
  }
}


</style>