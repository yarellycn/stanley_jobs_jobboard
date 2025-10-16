<script setup>    //setup: Executes before the HTML is displayed.
 import MyProfile from "./MyProfile.vue"
 import MyApplications from "./MyApplications.vue";
import { ref } from "vue";

const currentComponent = ref(MyProfile)

</script>

<template>
  <div class="popup-container">
    <div class="header-container">
      MY ACCOUNT
      <div class="red-button" @click="handleClose"></div>
    </div>
    <div class="body-container">
      <component v-bind:is="currentComponent"></component>
    </div>
    <div class="footer-container">
      <nav class="navfooter">
        <ul>
          <li><a href="#" @click="currentComponent=MyProfile">My profile</a></li>
          <li><a href="#" @click="currentComponent=MyApplications">My applications</a></li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.popup-container {
  width: 800px;
}

label {
  width: 100%;
}

@media (max-width: 767px) {
  form {
    font-size: 17px;
  }

  input {
    padding: 7.5px;margin-bottom: 15px;
    margin-bottom: 15px;
  }

  input[type='submit'] {
    margin-bottom: 10px;
  }

  .navfooter a {
    font-size: 20px;
  }
}
</style>