<script setup>
import CardInfo from '@/components/cardsInfo/cardPreview.vue';
import Navbar from '@/components/navbar/navbarVue.vue';
</script>

<template>
  <div class="container">
    <div class="firstSection">
     
        <div class="searchDiv">
          <div class="textColumn">
            <div class="title">
              <p class="subTitle">Welcome to</p>
              <h1 class="stanleyTitle">STANLEY JOBS</h1>
            </div>
          </div>

          <img src="../assets/Stanley_shrug_render.png" alt="Stanley" class="imgStanley">
        </div>
        <navbar />
    
    
      <div class="listGroup">
        <div class="topListGroup">
          <div class="searchInputs">
            <input type="text" class="inputSearch" placeholder="Search Jobs" />
          </div>
          <h1>Job Listing</h1>
          </div>
              <CardInfo />
              <CardInfo />
              <CardInfo />
              <CardInfo />
              <CardInfo />
              <CardInfo />
              <CardInfo />
              <CardInfo />
          </div>
    </div>
  </div>
</template>

<style>

</style>