<script setup>
  import { useTest } from '@/composables/useTest';
  const { logged, changeLogged } = useTest();
  function clicked(){
    changeLogged();
  }
</script>

<template>
  <main>
    <h1>Test View</h1>
    <p>{{ logged }}</p>
    <button @click="clicked">Toggle Logged</button>
  </main>
</template>

<style scoped>
</style>
