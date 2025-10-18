<script setup>    //setup: Executes before the HTML is displayed.
import { reactive } from "vue";   //reactive : Creates an object whose changes are automatically tracked. Ex: if formData.lastname changes, Vue will update the info on the HTML.
import { useNotifications } from "@/composables/useNotifications.js"


const { register, signupOpen, signupState } = userAPI();
const { add } = useNotifications()

const emit = defineEmits(['close'])   //defineEmits: Function that declares which events your component can emit to its parent.
function handleClose() {
  emit('close')                       //Sends the event "close" to the parent
}

const formData = reactive({
  lastname: "",
  firstname: "",
  email: "",
  birthdate: "",
  password: "",
  confirmPassword: "",
});

const errors = reactive({
  lastname: "",
  firstname: "",
  email: "",
  birthdate: "",
  password: "",
  confirmPassword: "",
});

const validateForm = () => {
  let isValid = true;

  // Reset all errors first
  for (const key in errors) errors[key] = "";

  // Lastname
  if (!formData.lastname.trim()) {
    add({title: "Error", message: "Please enter a last name"})

    isValid = false;
  }

  // Name
  if (!formData.firstname.trim()) {
    add({title: "Error", message: "Please enter a first name"})
    isValid = false;
  }

  // Email
  if (!formData.email.trim()) {
    add({title: "Error", message: "Please enter an email."})
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    add({title: "Error", message: "Invalid email."})
    isValid = false;
  }

  // Birthdate
  if (!formData.birthdate.trim()) {
    add({title: "Error", message: "Please enter a birthdate."})
    isValid = false;
  }

  // Password
  if (!formData.password) {
    add({title: "Error", message: "Please enter a password."})
    isValid = false;
  } else if (formData.password.length < 8) {
    add({title: "Error", message: "The password must be at least 8 characters long."})
    isValid = false;
  }

  // Confirm password
  if (!formData.confirmPassword) {
    errors.confirmPassword = "Veuillez confirmer le mot de passe.";
    add({title: "Error", message: "Please, confirm the password."})
    isValid = false;
  } else if (formData.confirmPassword !== formData.password) {
    add({title: "Error", message: "The passwords are not the same."})
    isValid = false;
  }

  return isValid;
};

async function submitForm(){
  if (validateForm()) {
    await register(formData)
  } else {
    add({title:"Error", message: Object.values(errors)});
    console.log("erreur")
  }
}
</script>

<template>
  <div class="popup-container">
    <div class="login-container">
      <div class="header">
        Inscription
        <div @click="signupState"></div>
      </div>

      <form @submit.prevent="submitForm">
        <label>Nom :</label>
        <input type="text" v-model="formData.lastname" />

        <label>Prénom :</label>
        <input type="text" v-model="formData.firstname" />

        <label>Email :</label>
        <input type="email" v-model="formData.email" />

        <label>Date de naissance :</label>
        <input type="date" v-model="formData.birthdate" />

        <label>Mot de passe :</label>
        <input type="password" v-model="formData.password" />

        <label>Confirmer le mot de passe :</label>
        <input type="password" v-model="formData.confirmPassword" />

        <input type="submit" value="S'Inscrire" />
      </form>

    </div>
  </div>
</template>

<style scoped>
.popup-container{
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 90vh;
  z-index: 9999;
  background-color: rgba(0, 0, 0, 0);
}

.login-container {
  height: 90%;
  min-height: 500px;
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
  font-size: 2em;
  color:white;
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
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

input {
  font-size: 18px;
  width: 100%;
  padding: 7px;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  transition: all 0.1s;
  border: 0;
}

input:focus[type="text"], input:focus[type="password"] {
  box-shadow: rgba(0, 0, 0, 0.9) 0 3px;
  transform: translateX(-7px) translateY(7px);
  outline: none;
}

input[type='submit'] {
  width: 40%;
  background-color: var(--color3);
  cursor: pointer;
  margin-top: 1.5em;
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

button:hover{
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
    height: 80vh;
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

  input[type='submit'] {
  width: 30%;
  font-size: 1.3em;
  background-color: var(--color3);
  cursor: pointer;
  margin-top: 18px;
}
}

@media (max-width: 767px) {
  form {
    font-size: 17px;
  }

  input {
    padding: 7.5px;
    margin-bottom: 17px;
  }

  input[type='submit'] {
    margin-bottom: 10px;
  }
}

@media (min-width: 768px) and (max-width: 1023px){
  input {
    margin-bottom: 18px;
    padding-bottom: 5px;
  }
}

@media (min-width: 1024px) {
  input {
    margin-bottom: 15px;
  }
}
</style>