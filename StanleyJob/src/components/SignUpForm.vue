<!--
  Button to call the SignUp form.
    <button @click="showSignUp = true">Click me to toggle modal</button>

  Call the SignUp form.
    <SignUpPage v-if="showSignUp" @close="showSignUp = false" />

  Script of the parent.
    const showSignUp = ref(false)
-->

<script setup>
import useVuelidate from "@vuelidate/core";
import { required } from "@vuelidate/validators";
const emit = defineEmits(['close'])

function handleClose() {
  emit('close')
}

// const formData = ref({
//   lastname: "",
//   name: "",
//   email: "",
//   password: "",
//   confirmPassword: "",
// })

// const rules = {
//   lastname: { required },
//   name: { required },
//   email: { required },
//   password: { required },
//   confirmPassword: { required },
// }

// const v$ = useVuelidate(rules, formData){

// }

// const submitForm = async() => {
//   console.log("Success, form submitted!");
// }
</script>

<template>
  <div class="login-container">
    <div class="header">
      Inscription
      <div @click="handleClose"></div>
    </div>
    <form onsubmit="return false">
      <label>Nom :</label>
      <input id="lastname" type="text" placeholder="Nom"/>
      <label>Prénom :</label>
      <input id="name" type="text" placeholder="Prénom"/>
      <label>Email :</label>
      <input id="email" type="email" placeholder="Email"/>
      <label>Mot de passe :</label>
      <input id="password" type="password" placeholder="Password"/>
      <label>Confirmer votre mot de passe :</label>
      <input id="passwordconf" type="password" placeholder="Password"/>
      <input type="submit" value="S'Inscrire" />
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

input:focus[type="text"], input:focus[type="password"], input:focus[type="email"] {
  box-shadow: rgba(0, 0, 0, 0.9) 0 3px;
  transform: translateX(-7px) translateY(7px);
  outline: none;
}

input[type='submit'] {
  width: 40%;
  background-color: var(--bus-yellow);
  cursor: pointer;
  margin-bottom: 15px;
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