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
        <ul>
          <li><a href="#">Jobs</a></li>
          <li><a href="#">Companies</a></li>
          <li v-if="logged"><a >My account</a></li>
          <li v-if="logged"><a @click="userLogout">Logout</a></li>
          <li v-if="!logged"><a @click="showLogin = true">Login</a></li>
        </ul>
      </nav>
</template>
