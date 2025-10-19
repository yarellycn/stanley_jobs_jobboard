<script setup>
import { ref, reactive, defineModel, onMounted } from "vue";
import { cookies } from '@/composables/cookies';
import { updateUser, updatePassword, showDeleteAccountConfirmation, deleteAccount } from "@/composables/userAPI.js";
import { userAuth } from '@/composables/userAuth';
import { useNotifications } from "@/composables/useNotifications.js"
import { useAccount } from "@/composables/useAccount";

const {add} = useNotifications();
const { showAccount } = useAccount();
const { userLogout } = userAuth();

function handleClose(){
    showDeleteAccountConfirmation.value = false;
}

async function confirmDeleteAccount(){
    const res = await deleteAccount();
    if (res.success) {
        // showDeleteAccountConfirmation.value = false;
        showAccount.value = false;
        userLogout();
    }
    add(res.notif)
}

</script>

<template>
  <div class="popup-wrapper">
    <div class="popup-container">
      <div class="header-container">
        DELETE ACCOUNT
        <div class="red-button" @click="handleClose"></div>
      </div>
      <div class="body-container">
        <div class="infodelete">
            <h1>Are you sure you want to delete your account ?</h1>
            <p>All your information will be deleted permanently, and you will not be able to retrieve it.</p>
        </div>
        <div class="button-container">
            <button class="mainbutton" @click="handleClose">No, I changed my mind</button>
            <button class="mainbutton deleteaction" @click="confirmDeleteAccount">Yes, delete my account</button>
        </div>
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
  height: 40vh;
  min-height: 300px;
  background-color: var(--color2);
  border: 5px solid black;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  width: 500px;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: popupIn 0.3s ease forwards;  /* Ajouter cette ligne */
}

.header-container {
  background-color: var(--color1);
  height: 15%;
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
  height: 85%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}

.infodelete{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

h1{
    margin-bottom: 25px;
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

.mainbutton {
  font-size: 15px;
  padding: 10px;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  transition: all 0.1s;
  border: none;
  margin-bottom: 25px;
  width: 40%;
  background-color: var(--color3);
  cursor: pointer;
  font-size: 18px;
  height: 42px;
}

.mainbutton:hover {
  transform: translateX(-2px) translateY(2px);
  box-shadow: rgba(0, 0, 0, 0.9) -5px 5px;
}

.mainbutton:active {
  transform: translateX(-7px) translateY(7px);
  box-shadow: none !important;
}

.button-container{
    width: 80%;
    display: flex;
    justify-content: space-around;
}

.deleteaction{
    background-color: rgb(213, 63, 63) !important;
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
