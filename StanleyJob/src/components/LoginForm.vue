<!--
  Button to call the Login form.
    <button @click="showLogin = true">Click me to toggle modal</button>

  Call the Login form.
    <LoginPage v-if="showLogin" @close="showLogin = false" />

  Script of the parent.
    const showLogin = ref(false)
-->

<script setup>
import ref from 'vue'
import axios from 'axios';

// Fermeture de la page login
const emit = defineEmits(['close'])

function handleClose() {
  emit('close')
}

//Récupérer info du form

  const email = ref("");
  const password = ref("");
  const user = ref(null);

async function login() {
  try {
    // on fait la requête uniquement quand on clique
    const { data } = await axios.get("http://localhost:3000/getUserEmail/" + email.value);
    user.value = data;

    console.log("Fetched user:", user.value);

    //if()

    // Vérification des identifiants


  } catch (e) {
    console.error(e);
  }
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
</template>

<style scoped>
.login-container {
  height: 70vh;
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
