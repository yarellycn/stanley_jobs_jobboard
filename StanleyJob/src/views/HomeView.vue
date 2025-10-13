<script setup>
import { ref } from 'vue';
import Notif from '@/components/NotificationContainer.vue';
import { useNotifications } from "@/composables/useNotifications"

const { add } = useNotifications()
const title = ref('');
const message = ref('');

function addNotif(){

  add({
    title: title.value,
    message: message.value,
  })
}

</script>

<template>
  <input type="text" v-model="title">
  <input type="text" v-model="message">
  <button @click="addNotif()">add</button>
  <Notif/>
</template>
