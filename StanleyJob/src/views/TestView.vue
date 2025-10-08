<script setup>
import Login from '@/components/LoginForm.vue';
import {ref} from 'vue';

const showLogin = ref(false);
</script>

<template>
  <main>
    <button @click="showLogin = true">Click me to toggle modal</button>
    <Login v-if="showLogin" @close="showLogin = false" />
  </main>
</template>


<style scoped>
  main{
    background-color: grey;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
