<script setup>
import { ref, onMounted, watch } from "vue";
import CardInfo from "@/components/cardsInfo/cardPreview.vue";
import Navbar from "@/components/navbar/navbarVue.vue";
import LoginForm from "@/components/LoginForm.vue";
import SignUpForm from "@/components/SignUpForm.vue";
import AccountTest from "@/components/AccountTest.vue";
import { userAuth } from "@/composables/userAuth";
import { useAccount } from "@/composables/useAccount";
import { userRegister } from "@/composables/userRegister";

// Stanley
import normal from "@/assets/Stanley_shrug.png";
import question from "@/assets/Stanley_question.png"; 

const { formOpen } = userAuth();
const {signupOpen} = userRegister();
const { showAccount, accountState } = useAccount();
const jobs = ref([]); 
const searchQuery = ref("");  
const filteredJobs = ref([]); 
const stanley = ref(normal)

// Fetch des jobs
onMounted(async () => {
  try {
    const res = await fetch("http://localhost:3000/search");
    jobs.value = await res.json();
    filteredJobs.value = jobs.value;
  } catch (err) {
    console.error("Erreur lors du fetch:", err);
  }
});

// regarde le changement de searchquery et affiche le nouveau

watch(searchQuery, (newQuery) => {
  const query = newQuery.toLowerCase();
  filteredJobs.value = jobs.value.filter(
    (job) =>
      job.jobTitle.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query)
  );
  stanley.value = filteredJobs.value.length > 0 ? normal : question;
});
</script>
<template>
  <SignUpForm v-if="signupOpen"/>
  <LoginForm v-if="formOpen" />
  <AccountTest v-if="showAccount" />
 <div class="container">
  
  <!-- HEADER SECTION -->
  <div class="header-section">
    <div class="searchDiv">
      <div class="textColumn">
        <div class="title">
          <p class="subTitle">Welcome to</p>
          <h1 class="stanleyTitle">STANLEY JOBS</h1>
        </div>
      </div>
      <img
        :src="stanley"
        alt="Stanley"
        class="imgStanley"
      />
    </div>
    <navbar />
  </div>

  <!-- MAIN SECTION -->
  <div class="main-section">
    <div class="listGroup">
      <div class="topListGroup">
          <input
            type="text"
            class="inputSearch"
            placeholder="Search Jobs"
            v-model="searchQuery"
          />

        <h1>Job Listing</h1>
      </div>
      <div v-if="filteredJobs.length > 0" class="cardsContainer">
        <CardInfo
          v-for="job in filteredJobs"
          :key="job.id"
          :title="job.jobTitle"
          :company="job.company"
          :details="job.details"
          :salary="job.salary"
        />
      </div>

      <p v-else class="noResults">
        No results found
      </p>
    </div>
  </div>
</div>

</template>

<style>
.noResults {
  text-align: center;
  align-items: center;
  font-size: 1.5em;
  color: #555;
  margin-top: 2em;
}
</style>
