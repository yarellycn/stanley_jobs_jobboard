<script setup>
  import { ref } from 'vue';
  import Login from '@/components/LoginForm.vue';
  const showLogin = ref(false)
</script>

<template>
  <Login v-if="showLogin" @close="showLogin = false" />
      <nav class="navbox">
        <ul>
          <li><a href="#">Jobs</a></li>
          <li><a href="#">Companies</a></li>
          <li><a @click="showLogin = true">Account</a></li>
          <li><a href="#">Log out</a></li>
        </ul>
      </nav>
</template>
