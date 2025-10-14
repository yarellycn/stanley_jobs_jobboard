<script setup>
import { RouterView } from 'vue-router';
import Notif from '@/components/NotificationContainer.vue';
import { cookies } from '@/composables/cookies';
const { isLogged, logged } = cookies();
isLogged();
</script>


<template>
  <Notif/>
  <RouterView />
</template>