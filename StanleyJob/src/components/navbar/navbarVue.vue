<script setup>
  import { ref } from 'vue';
  import { userAuth } from '@/composables/userAuth';
  import Login from '@/components/LoginForm.vue';
  import {cookies} from '@/composables/cookies';
  const {userLogout} = userAuth();
  const {logged, isLogged, getUserData} = cookies();
  const showLogin = ref(false)
</script>

<template>
      <Login v-if="showLogin" @close="showLogin = false" />
      <nav class="navbox">
        <button>Jobs</button>
        <button>Companies</button>
        <button v-if="logged">My account</button>
        <button v-if="logged" @click="userLogout">Logout</button>
        <button v-if="!logged" a @click="showLogin = true">Login</button>
      </nav>
</template>
