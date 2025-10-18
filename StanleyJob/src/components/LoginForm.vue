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
import { ref } from "vue";
import { userAuth } from "@/composables/userAuth";
import { cookies } from "@/composables/cookies";
import { userRegister } from "@/composables/userRegister";

const { auth, formState } = userAuth();
const { signupOpen, signupState } = userRegister();

function handleClose() {
  formState();
}

// Form
const email = ref("");
const password = ref("");

async function login() {
  try {
    const result = await auth(email.value, password.value);
    if (result) {
      formState();
    }
  } catch (error) {
    console.error("Login failed:", error);
  }
}
</script>

<template>
  <div class="popup-container">
    <div class="login-container">
      <div class="header">
        CONNECTION
        <div @click="handleClose"></div>
      </div>
      <div class="form-container">
        <form onsubmit="return false">
          <label>Email</label>
          <input type="text" placeholder="Email" v-model="email" required />
          <label>Password</label>
          <input
            type="password"
            placeholder="Password"
            v-model="password"
            required
          />
          <input type="submit" value="Login" @click="login" />
        </form>
        <button @click="signupState()">New ? Create an account !</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.popup-container {
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  z-index: 9999;
  background-color: rgba(0, 0, 0, 0);
}

.login-container {
  height: 500px;
  min-height: 400px;
  width: 450px;
  background-color: var(--color2);
  border: 5px solid black;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: popupIn 0.3s ease forwards;
}

.header {
  background-color: var(--color1);
  height: 10%;
  width: 100%;
  padding-left: 10px;
  padding-right: 10px;

  font-size: 1.5em;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 5px solid black;
}

.header div {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: rgb(241, 8, 8);
  border: 3px solid black;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: 0.1s all;
}

.header div:hover {
  transform: scale(0.9);
  background-color: red;
}

.form-container {
  height: 90%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

form {
  width: 60%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  gap: 10px;
}

.form-container button {
  font-size: 1.5em;
}

input {
  font-size: 1.3em;
  width: 100%;
  padding: 10px;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  transition: all 0.1s;
  border: 0;
  margin-bottom: 10px;
}

input:focus[type="text"],
input:focus[type="password"] {
  box-shadow: rgba(0, 0, 0, 0.9) 0 3px;
  transform: translateX(-7px) translateY(7px);
  outline: none;
}

input[type='submit'] {
  width: 60%;
  background-color: var(--color3);
  cursor: pointer;
  margin-top: 15px;
}

input[type="submit"]:hover {
  transform: translateX(-2px) translateY(2px);
  box-shadow: rgba(0, 0, 0, 0.9) -5px 5px;
}

input[type="submit"]:active {
  transform: translateX(-7px) translateY(7px);
  box-shadow: none !important;
}

label {
  width: 100%;
  font-size: 1.5em;
}

button {
  font-size: 15px;
  background-color: transparent;
  border: 0;
  border-bottom: 1px solid var(--color2);
  cursor: pointer;
  transition: all 0.2s;
}

button:hover {
  border-bottom: 1px solid black;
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

@media (max-width: 575px) {
  .login-container {
    width: 100%;
    min-height: 350px;
  }

  .header {
    font-size: 2em;
  }

  form {
    width: 70%;
  }

  input {
    font-size: 1.3em;
    padding: 8px;
  }

  input[type="submit"] {
    width: 50%;
    font-size: 1.4em;
  }

  label {
    font-size: 1.6em;
  }

  .form-container button {
    font-size: 1.5em;
  }
}
</style>
