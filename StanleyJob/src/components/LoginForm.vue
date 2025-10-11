<!-- eslint-disable no-unused-vars -->
<!--
  Button to call the Login form.
    <button @click="showLogin = true">Click me to toggle modal</button>

  Call the Login form.
    <LoginPage v-if="showLogin" @close="showLogin = false" />

  Script of the parent.
    const showLogin = ref(false)
-->

<script setup>
import { ref } from 'vue';
import { userAuth } from '@/composables/userAuth'
import VueCookies from 'vue-cookies'

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}


// Fermeture de la page login
const emit = defineEmits(['close'])

function handleClose() {
  emit('close')
}

// Form
const { auth, user } = userAuth()

const email = ref('');
const password = ref('');

async function login() {
  const login = await auth(email.value, password.value);
}

function showCookies(){
  console.log(document.cookie);
  const userCookie = getCookie('user');
  const userInfo = userCookie ? JSON.parse(decodeURIComponent(userCookie)) : null;
  console.log(userInfo);
}

</script>

<template>
  <div class="login-container">
    <div class="header">
      Connexion
      <div @click="handleClose"></div>
    </div>
    <form onsubmit="return false">
      <label>Email</label>
      <input type="text" placeholder="Email" v-model="email" required/>
      <label>Password</label>
      <input type="password" placeholder="Password" v-model="password" required/>
      <input type="submit" value="Login" @click="login"/>
    </form>
  </div>
  <button @click="showCookies()">cookie</button>
</template>

<style scoped>
.login-container {
  height: 600px;
  min-height: 400px;
  width: 500px;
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

form {
  height: 90%;
  width: 60%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

input {
  font-size: 15px;
  width: 100%;
  padding: 10px;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  transition: all 0.1s;
  border: 0;
  margin-bottom: 40px;
}

input:focus[type="text"], input:focus[type="password"] {
  box-shadow: rgba(0, 0, 0, 0.9) 0 3px;
  transform: translateX(-7px) translateY(7px);
  outline: none;
}

input[type='submit'] {
  width: 40%;
  background-color: var(--bus-yellow);
  cursor: pointer;
}

input[type='submit']:hover {
  transform: translateX(-2px) translateY(2px);
  box-shadow: rgba(0, 0, 0, 0.9) -5px 5px;
}

input[type='submit']:active {
  transform: translateX(-7px) translateY(7px);
  box-shadow: none !important;
}

label {
  width: 100%;
}
</style>
