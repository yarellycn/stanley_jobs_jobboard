<script setup>
import { RouterView } from 'vue-router';
import NotificationContainer from '@/components/NotificationContainer.vue';
import {useNotifications} from '@/composables/useNotifications';
</script>

<template>
  <RouterView />
  <NotificationContainer/>
</template>