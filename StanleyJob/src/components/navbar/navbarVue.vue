<script setup>
  import { ref } from 'vue';
  import { userAuth } from '@/composables/userAuth';
  import { useAccount } from '@/composables/useAccount';
  import Login from '@/components/LoginForm.vue';
  import {cookies} from '@/composables/cookies';


  const {userLogout, formState} = userAuth();
  const {logged, isLogged, getUserData} = cookies();
  const { showAccount, accountState } = useAccount();
  const showLogin = ref(false)


</script>

<template>
      <nav class="navbox">
        <button v-if="logged" @click="accountState">My account</button>
        <button v-if="logged" @click="userLogout">Logout</button>
        <button v-if="!logged" a @click="formState">Login</button>
      </nav>
</template>
