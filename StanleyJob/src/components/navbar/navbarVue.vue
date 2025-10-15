<script setup>
  import { ref } from 'vue';
  import { userAuth } from '@/composables/userAuth';
  import Login from '@/components/LoginForm.vue';
  import {cookies} from '@/composables/cookies';
  const {userLogout, formState} = userAuth();
  const {logged, isLogged, getUserData} = cookies();
  const showLogin = ref(false)
</script>

<template>
      <nav class="navbox">
        <button v-if="logged">My account</button>
        <button v-if="logged" @click="userLogout">Logout</button>
        <button v-if="!logged" a @click="formState">Login</button>
      </nav>
</template>
