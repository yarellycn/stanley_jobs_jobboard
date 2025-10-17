<script setup>    //setup: Executes before the HTML is displayed.
import { reactive } from "vue";   //reactive : Creates an object whose changes are automatically tracked. Ex: if formData.lastname changes, Vue will update the info on the HTML.
import { register } from "@/composables/userAPI"
import { useNotifications } from "@/composables/useNotifications.js"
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
    add({title:"Error", message: Object.values(errors)});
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

      <label>First name:</label>
      <input type="text" v-model="formData.firstname" />

      <label>Email:</label>
      <input type="email" v-model="formData.email" />

      <label>Date of birth:</label>
      <input type="date" v-model="formData.birthdate" />

      <label>Password:</label>
      <input type="password" v-model="formData.password" />

      <label>Confirm password:</label>
      <input type="password" v-model="formData.confirmPassword" />

      <input type="submit" value="Sign Up" />
    </form>
  </div>
</template>

<style scoped>
.popup-container {
  width: 500px;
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