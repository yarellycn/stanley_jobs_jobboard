<script setup>
//setup: Executes before the HTML is displayed.
import MyProfile from "./MyProfile.vue";
import MyApplications from "./MyApplications.vue";
import { ref } from "vue";
import { useAccount } from "../composables/useAccount";

const currentComponent = ref(MyProfile);
const { accountState } =useAccount();

function handleClose(){
  accountState();
}
</script>

<template>
  <div class="popup-wrapper">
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
            <li>
              <a href="#" @click="currentComponent = MyProfile">My profile</a>
            </li>
            <li>
              <a href="#" @click="currentComponent = MyApplications">My applications</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ========= POP-UP COMPOSANT ========= */
/* HEADER */
.popup-wrapper {
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  z-index: 9999;
  background-color: rgba(0, 0, 0, 0.3);
  top: 0;
  left: 0;
}

/* ========= POP-UP COMPOSANT ========= */
.popup-container {
  height: 70vh;
  min-height: 400px;
  background-color: var(--color2);
  border: 5px solid black;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  width: 800px;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: popupIn 0.3s ease forwards;  /* Ajouter cette ligne */
}

.header-container {
  background-color: var(--color1);
  height: 10%;
  width: 100%;
  padding-left: 10px;
  padding-right: 10px;
  font-size: 30px;
  color: white;

  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 5px solid black;
}

/* CLOSE RED BUTTON */
.red-button {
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

.red-button:hover {
  transform: scale(0.9);
  background-color: red;
}

/* BODY */
.body-container {
  height: 80%;
  width: 100%;
}

/* FOOTER */
.footer-container {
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
  background-color: var(--color2);
  box-shadow: -5px 5px 0px 1px #000;
  border: 2px solid #000;
  border-radius: 0.5em;
}

.navfooter ul {
  width: 100%;
  display: flex;
}

@keyframes popupIn {
  0% {
    opacity: 0;
    transform: scale(0.7) translateY(20px);
  }
  60% {
    opacity: 1;
    transform: scale(1.05) translateY(-5px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.navfooter li {
  flex: 1;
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


@media (max-width: 767px) {
  form {
    font-size: 17px;
  }

  input {
    padding: 7.5px;
    margin-bottom: 15px;
    margin-bottom: 15px;
  }

  input[type="submit"] {
    margin-bottom: 10px;
  }

  .navfooter a {
    font-size: 20px;
  }
}
</style>
