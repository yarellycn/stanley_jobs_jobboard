<!--
  Button to call the SignUp form.
    <button @click="showSignUp = true">Click me to toggle modal</button>

  Call the SignUp form.
    <SignUpPage v-if="showSignUp" @close="showSignUp = false" />

  Script of the parent.
    const showSignUp = ref(false)
-->

<script setup>    //setup: executes before the HTML is displayed.
import { reactive } from "vue";   //reactive : creates an object whose changes are automatically tracked. Ex: if formData.lastname changes, Vue will update the info on the HTML.
import useVuelidate from "@vuelidate/core";   //function that validates a form
import { email, minLength, required } from "@vuelidate/validators";

const emit = defineEmits(['close'])   //defineEmits: function that declares which events your component can emit to its parent

function handleClose() {
  emit('close')                       //sends the event "close" to the parent
}

const formData = reactive({
  lastname: "",
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
})

const matchPassword = (value) => {
  return value === formData.password;
}

const rules = {
  lastname: { required },
  name: { required },
  email: { required, email },
  password: { required, minLength: minLength(8) },
  confirmPassword: { required, matchPassword },
}

const isItValid = useVuelidate(rules, formData);

const submitForm = async() => {
  const result = await isItValid.value.$validate(); //await bc since the function is asynchronous we want for it to finish validating before continuing w the function
  if (result) {
    alert("Success, form submitted!");
  } else {
    alert("Error, form not submitted!")
  }
}
</script>

<template>
  <div class="login-container">
    <div class="header">
      Inscription
      <div @click="handleClose"></div>
    </div>

    <!-- <form onsubmit="return false"> -->
      <form @submit.prevent="submitForm">
      <label>Nom :</label>
      <input type="text" placeholder="Nom" v-model="formData.lastname"/>

      <label>Prénom :</label>
      <input type="text" placeholder="Prénom" v-model="formData.name"/>
      
      <label>Email :</label>
      <input type="email" placeholder="Email" v-model="formData.email"/>
      
      <label>Mot de passe :</label>
      <input type="password" placeholder="Password" v-model="formData.password"/>

      <label>Confirmer votre mot de passe :</label>
      <input type="password" placeholder="Password" v-model="formData.confirmPassword"/>

      <input type="submit" value="S'Inscrire"/>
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
  margin-bottom: 35px;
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