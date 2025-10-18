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
  padding: 1.5em;
  border: 6px solid #000;
  box-shadow: -5px 5px 0px 1px #000;
  border-radius: 0;
  background: #f5f5f5;
  transition: all 0.3s ease;
  cursor: pointer;
}

/* --- HEADER --- */
  .cardInfo {
    display: flex;
    align-items: center;
    width: 100%;
  }

.jobTitle {
  font-size: 2rem;
  flex: 1;
}

.cardRightInfo {
    display: flex;
    justify-content: flex-end;
    gap:1.5em;
    align-items: center;
    flex: 1
}

.cardRightInfo a,
.cardRightInfo p {
  text-align: center;
}

/* ===== btn =====  */
.learnMore {
  text-decoration: none;
  color: var(--color1);
  cursor: pointer;
  font-size: 1.6em;
  transition: color 0.3s ease;
}

.learnMore:hover {
  color: #ff4b4b;
}

.applybtn {
  box-shadow: -5px 5px #000;
  background-color: var(--color3);
  padding: 0.2em 0.4em;
  border-radius: 0;
  color: #000;
  font-size: 1.5em;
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
  font-size: 1.9em;
  font-weight: 500;
  color: #222;
  word-break: break-word;
}

/* ==== DETAILS ==== */
.cardDetails {
  margin-top: 1em;
  padding: 1em;
  border-top: 2px solid #ccc;
}

.cardDetails p {
  font-size: 1.4em;
  margin-bottom: 0.5em;
}

/* ==== ANIMATION ==== */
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

/* --- RESPONSIVE --- */

/* Tablettes moyennes  */
@media (max-width: 992px) {
  .cardContainer {
    padding: 0.8em;
  }

  .cardInfo {
    display: flex;
    align-items: center;
    width: 100%;
  }

  .jobTitle {
    font-size: 1.8rem;
  }

  .company {
    font-size: 1.6rem;
  }

  .applybtn {
    font-size: 1.5em;
    padding: 0.2em 0.6em;
  }

  .learnMore {
    font-size: 1.4em;
  }

  .cardRightInfo {
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    flex: 1;
    min-width: 180px;
  }
}

/* Tablette */
@media (max-width: 768px) {
  .cardContainer {
    padding: 0.7em;
  }

  .cardInfo {
  display: flex;
  align-items: center;
  width: 100%;
  }

  .jobTitle {
    font-size: 1.6rem;
  }

  .company {
    font-size: 1.5rem;
  }

  .applybtn {
    font-size: 1.4em;
    padding: 0.2em 0.4em;
  }

  .learnMore {
    font-size: 1.3em;
  }

  .cardRightInfo {
    gap: 1em;
  }
}

/* Téléphones */
@media (max-width: 576px) {
  .cardContainer {
    width: 90%;
    padding: 0.8em;
    border-width: 5px;
  }

  .cardInfo {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6em;
    text-align: center;
  }

  .jobTitle {
    font-size: 1.6rem;
    width: 100%;
  }

  .learnMore {
    order: 2;
    font-size: 1.3em;
    margin-top: 0.3em;
  }

  .cardRightInfo {
    order: 3;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6em;
    width: 100%;
  }

  .applybtn {
    width: 30%;
    font-size: 1.3em;
    padding: 0.2em;
  }

  .company {
    font-size: 1.4rem;
    text-align: center;
  }

  .cardDetails p {
    font-size: 1.3em;
  }
}
</style>
