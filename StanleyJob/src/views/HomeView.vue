<script setup>
import { ref } from "vue";
import CardInfo from "@/components/cardsInfo/cardPreview.vue";
import Navbar from "@/components/navbar/navbarVue.vue";
import LoginForm from "@/components/LoginForm.vue";
import SignUpForm from "@/components/SignUpForm.vue";
import AccountTest from "@/components/AccountTest.vue";

import { userAuth } from "@/composables/userAuth";
import { useAccount } from "@/composables/useAccount";
import { useSearch } from "@/composables/useSearch";
import { useApplyJobs } from "@/composables/useApplyJobs";

const { formOpen } = userAuth();
const { showAccount } = useAccount();
const { searchQuery, filteredJobs, stanley } = useSearch();
const { applyToJob } = useApplyJobs();
</script>

<template>
  <SignUpForm v-if="signupOpen"/>
  <LoginForm v-if="formOpen" />
  <AccountTest v-if="showAccount" />

  <div class="container">
    <div class="header-section">
      <div class="searchDiv">
        <div class="textColumn">
          <div class="title">
            <p class="subTitle">Welcome to</p>
            <h1 class="stanleyTitle">STANLEY JOBS</h1>
          </div>
        </div>
        <img :src="stanley" alt="Stanley" class="imgStanley" />
      </div>
      <navbar />
    </div>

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
            :id="job.id"
            :title="job.jobTitle"
            :company="job.company"
            :details="job.details"
            :salary="job.salary"
            @apply="applyToJob"
          />
        </div>

        <p v-else class="noResults">No results found</p>
      </div>
    </div>
  </div>
</template>
