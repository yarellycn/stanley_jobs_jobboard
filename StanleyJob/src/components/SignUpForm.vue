<!--
  Button to call the SignUp form.
    <button @click="showSignUp = true">Click me to toggle modal</button>

  Call the SignUp form.
    <SignUpPage v-if="showSignUp" @close="showSignUp = false" />

  Script of the parent.
    const showSignUp = ref(false)
-->

<script setup>    //setup: Executes before the HTML is displayed.
import { reactive } from "vue";   //reactive : Creates an object whose changes are automatically tracked. Ex: if formData.lastname changes, Vue will update the info on the HTML.
import { register } from "@/composables/userAPI"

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
})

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
    errors.lastname = "Le nom est requis.";
    isValid = false;
  }

  // Name
  if (!formData.firstname.trim()) {
    errors.firstname = "Le prénom est requis.";
    isValid = false;
  }

  // Email
  if (!formData.email.trim()) {
    errors.email = "L'email est requis.";
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = "Email invalide.";
    isValid = false;
  }

  // Birthdate
  if (!formData.birthdate.trim()) {
    errors.birthdate = "La date de naissance est requise.";
    isValid = false;
  }

  // Password
  if (!formData.password) {
    errors.password = "Le mot de passe est requis.";
    isValid = false;
  } else if (formData.password.length < 8) {
    errors.password = "Le mot de passe doit contenir au moins 8 caractères.";
    isValid = false;
  }

  // Confirm password
  if (!formData.confirmPassword) {
    errors.confirmPassword = "Veuillez confirmer le mot de passe.";
    isValid = false;
  } else if (formData.confirmPassword !== formData.password) {
    errors.confirmPassword = "Les mots de passe ne correspondent pas.";
    isValid = false;
  }

  return isValid;
};

async function submitForm(){
  if (validateForm()) {
    await register(formData)
  } else {
    console.log("erreur")
  }
}
</script>

<template>
  <div class="popup-container">
    <div class="header-container">
      CREATE A NEW ACCOUNT
      <div class="red-button" @click="handleClose"></div>
    </div>
    <form @submit.prevent="submitForm">
      <label>Last name:</label>
      <input type="text" v-model="formData.lastname" />
      <p class="error">{{ errors.lastname }}</p>

      <label>First name:</label>
      <input type="text" v-model="formData.firstname" />
      <p class="error">{{ errors.name }}</p>

      <label>Email:</label>
      <input type="email" v-model="formData.email" />
      <p class="error">{{ errors.email }}</p>

      <label>Date of birth:</label>
      <input type="date" v-model="formData.birthdate" />

      <label>Password:</label>
      <input type="password" v-model="formData.password" />
      <p class="error">{{ errors.password }}</p>

      <label>Confirm password:</label>
      <input type="password" v-model="formData.confirmPassword" />
      <p class="error">{{ errors.confirmPassword }}</p>

      <input type="submit" value="Sign Up" />
    </form>
  </div>
</template>

<style scoped>
.popup-container {
  width: 500px;
}

form {
  font-size: 19px;
  height: 90%;
  width: 60%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

input {
  font-size: 15px;
  padding: 10px;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  transition: all 0.1s;
  border: 0;
  margin-bottom: 25px;
}

input:focus[type="text"], input:focus[type="password"], input:focus[type="email"] {
  box-shadow: rgba(0, 0, 0, 0.9) 0 3px;
  transform: translateX(-7px) translateY(7px);
  outline: none;
}

input[type='submit'] {
  font-size: 18px;
}

label {
  width: 100%;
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
</style>