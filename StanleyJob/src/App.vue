<script setup>
import { RouterView } from 'vue-router';
import Notif from '@/components/NotificationContainer.vue';
console.log(document.cookie)
</script>


<template>
  <Notif/>
  <RouterView />
</template>