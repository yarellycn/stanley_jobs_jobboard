<script setup>
import Login from '@/components/LoginForm.vue';
import {ref} from 'vue';
import { cookies } from '@/composables/cookies';

const { isLogged } = cookies();
const logged = ref(isLogged());
const showLogin = ref(false);
</script>

<template>
  <main>
    <p v-if="logged">Logged In</p>
    <p v-else>Not logged In</p>

    <button @click="showLogin = true">Click me to toggle modal</button>
    <Login v-if="showLogin" @close="showLogin = false" />
  </main>
</template>

<style scoped>
</style>
