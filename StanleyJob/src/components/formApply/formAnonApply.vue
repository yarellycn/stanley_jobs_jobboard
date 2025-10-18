<template>
  <div class="popup-container">
    <div class="login-container">
      <div class="header">
        Apply to this position
        <div @click="onClose"></div>
      </div>

      <form @submit.prevent="handleSubmit">
        <label>First Name :</label>
        <input 
          type="text" 
          v-model="firstName" 
          placeholder="First name"
          required
        />

        <label>Last Name :</label>
        <input 
          type="text" 
          v-model="lastName" 
          placeholder="Last name"
          required
        />

        <label>Email :</label>
        <input 
          type="email" 
          v-model="email" 
          placeholder="email@example.com"
          required
        />

        <input type="submit" value="Apply" />
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  jobId: Number
});

const emit = defineEmits(['submit', 'close']);

const firstName = ref('');
const lastName = ref('');
const email = ref('');

const handleSubmit = () => {
  emit('submit', {
    jobId: props.jobId,
    email: email.value,
    firstName: firstName.value,
    lastName: lastName.value
  });
};

const onClose = () => {
  emit('close');
};
</script>

<style scoped>
.popup-container{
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
  height: auto;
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
  height: 60px;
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

form {
  width: 60%;
  padding: 2em 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

input {
  font-size: 1.3em;
  width: 100%;
  padding: 7px;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  transition: all 0.1s;
  border: 0;
}

input:focus[type="text"], input:focus[type="email"] {
  box-shadow: rgba(0, 0, 0, 0.9) 0 3px;
  transform: translateX(-7px) translateY(7px);
  outline: none;
}

input[type='submit'] {
  width: 60%;
  background-color: var(--color3);
  cursor: pointer;
  margin-top: 1.4em;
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
  font-size: 1.4em;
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

  input[type='submit'] {
    width: 50%;
    font-size: 1.4em;
  }

  label{
    font-size: 1.6em;
  }
}
</style>

