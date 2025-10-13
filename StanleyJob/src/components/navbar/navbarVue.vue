<script setup>
  import { ref } from 'vue';
  import { userAuth } from '@/composables/userAuth';
  import Login from '@/components/LoginForm.vue';
  const {userLogout} = userAuth();
  const showLogin = ref(false)
</script>

<template>
  <Login v-if="showLogin" @close="showLogin = false" />
      <nav class="navbox">
        <ul>
          <li><a href="#">Jobs</a></li>
          <li><a href="#">Companies</a></li>
          <li><a @click="showLogin = true">Account</a></li>
          <li><a @click="userLogout">Log out</a></li>
        </ul>
      </nav>
</template>
