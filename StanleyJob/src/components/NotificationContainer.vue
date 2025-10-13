<!-- src/components/NotificationsContainer.vue -->
<script setup>
import { useNotifications } from "@/composables/useNotifications"
import Notification from "@/components/NotificationComponent.vue"

const { state } = useNotifications()
</script>

<template>
  <div class="notifications-container">
    <TransitionGroup name="fade" tag="div">
      <Notification
        v-for="n in state.list"
        :key="n.id"
        :title="n.title"
        :message="n.message"
      />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.notifications-container {
  height: 100vh;
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  flex-direction: column-reverse;
}

/* animation d'apparition/disparition */
.fade-enter-active, .fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
