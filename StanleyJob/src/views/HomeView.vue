<script setup>
import { ref } from "vue";
import CardInfo from "@/components/cardsInfo/cardPreview.vue";
import Navbar from "@/components/navbar/navbarVue.vue";
import LoginForm from "@/components/LoginForm.vue";
import SignUpForm from "@/components/SignUpForm.vue";
import AccountTest from "@/components/AccountTest.vue";
import FormAnonApply from "@/components/formApply/formAnonApply.vue";

import { userAuth } from "@/composables/userAuth";
import { userRegister } from "@/composables/userRegister";
import { useAccount } from "@/composables/useAccount";
import { useSearch } from "@/composables/useSearch";
import { useApplyJobs } from "@/composables/useApplyJobs";

const { formOpen } = userAuth();
const { signupOpen } = userRegister();
const { showAccount } = useAccount();
const { searchQuery, filteredJobs, stanley } = useSearch();
const { applyToJob, applyAnonymous, showAnonForm, currentJobId, closeAnonForm } = useApplyJobs();

const handleAnonSubmit = ({ jobId, email, firstName, lastName }) => {
  applyAnonymous(jobId, email, firstName, lastName);
};
</script>

<template>
  <div>
    <SignUpForm v-if="signupOpen"/>
    <LoginForm v-if="formOpen" />
    <AccountTest v-if="showAccount" />
    <FormAnonApply 
      v-if="showAnonForm" 
      :jobId="currentJobId"
      @submit="handleAnonSubmit"
      @close="closeAnonForm"
    />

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
  </div>
</template>
