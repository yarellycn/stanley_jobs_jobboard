<script setup>    //setup: Executes before the HTML is displayed.
 import MyProfile from "./MyProfile.vue"
 import MyApplications from "./MyApplications.vue";
import { ref } from "vue";

const currentComponent = ref(MyProfile)

</script>

<template>
  <div class="login-container">
    <div class="header">
      My Account
      <div @click="handleClose"></div>
    </div>
    <div class="body">
      <component v-bind:is="currentComponent"></component>
    </div>
    <div class="footer">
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
.login-container {
  height: 70vh;
  min-height: 400px;
  width: 800px;
  background-color: var(--snow);
  border: 5px solid black;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;

  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  background-color: var(--platinium);
  height: 10%;
  width: 100%;
  padding-left: 10px;
  padding-right: 10px;
  font-size: 30px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 5px solid black;
}

.header div {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color:rgb(241, 8, 8);
  border: 3px solid black;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: 0.1s all;
}

.header div:hover{
  transform: scale(0.9);
  background-color: red;
}

.body{
  height: 80%;
}

.footer{
  background-color: var(--platinium);
  height: 10%;
  width: 100%;
  padding-left: 10px;
  padding-right: 10px;
  font-size: 30px;

  display: flex;
  align-items: center;
  justify-content: center;
  border-top: 5px solid black;
}

.navfooter {
  width: 60%;
  height: 60%;
  display: flex;
  justify-content: center;
  /* background-color: var(--grey); */
  box-shadow: -5px 5px 0px 1px #000;
  border: 2px solid #000;
  border-radius: 0.5em;
}

.navfooter ul {
  width: 100%;
  display: flex;
}

.navfooter li {
  flex: 1;
  /* border: solid 2px #000; */
  transition: all 0.3s;
}

.navfooter a {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  width: 100%;
  height: 100%;
}

.navfooter li:hover {
  box-shadow: 2px 2px 0px var(#000);
  transform: translate(-2px, -2px);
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