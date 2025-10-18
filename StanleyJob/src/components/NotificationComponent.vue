<!-- eslint-disable no-unused-vars -->
<script setup>
import { useNotifications } from "@/composables/useNotifications"

  const { remove } = useNotifications();

  const props = defineProps({
      id: {
          type: Number
      },
      title: {
          type: String,
          default: "Notification"
      },
      message: {
        type: String
      }
  });

  function closeNotif(){
    remove(props.id);
  }

</script>

<template>
  <div class="notification">
    <div class="header">
      {{title}}
      <div class="close" @click="closeNotif()"></div>
    </div>
    <div class="message">
      {{ message }}
    </div>
  </div>
</template>

<style scoped>
  .notification{
    min-height: 100px;
    width: 350px;
    background-color: var(--color2);
    border: 2px solid black;
    box-shadow: black -5px 5px;
    transition: all 0.1s ease-in-out;
    margin-bottom: 10px;
    font-size: 1.5em;
  }

  .notification:hover{
    transform: scale(1.05);
  }

  .header{
    color:white;
    background-color: var(--color1);
    border-bottom: 2px solid black;
    padding: 2px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }


  .header div{
    background-color: red;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 1px solid black;
  }

  .header div:hover{
    cursor: pointer;
  }

  .message{
    padding: 2px;
  }

  @media (max-width: 575px) {
  .notification{
    min-height: 100px;
    width: 250px;
    background-color: var(--color2);
    border: 2px solid black;
    box-shadow: black -5px 5px;
    transition: all 0.1s ease-in-out;
    margin-bottom: 10px;
    font-size: 1.5em;
  }

  }
</style>
