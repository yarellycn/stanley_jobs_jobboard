<script setup>
import { ref, defineModel, onMounted } from "vue";
import { cookies } from '@/composables/cookies';

const { getUserData } = cookies();

const user = defineModel({
    type: Object,
    default: () => ({
        first_name: "",
        last_name: "",
        email: "",
        birthdate: "",
    }),
})

onMounted(() => {
    const data = getUserData()
    console.log(data)
    user.value = data
})

const isEditing = ref(false)
function toggleEdit(){
    isEditing.value = !isEditing.value
}

</script>

<template>
    <div class="profile-container">
        <div class="profileheader">
            <p class="subtitle">My Profile</p>
            <button @click="toggleEdit">
                <img src="../assets/edit.png" v-if="!isEditing"></img>
                <img src="../assets/back.png" v-else></img>
            </button>
        </div>
        <form id="showProfile">
            <label>Last name:</label>
            <input :disabled="!isEditing" type="text" v-model="user.last_name"/>

            <label>First name:</label>
            <input :disabled="!isEditing" type="text" v-model="user.first_name"/>

            <label>Email:</label>
            <input :disabled="!isEditing" type="email" v-model="user.email"/>

            <label>Date of birth:</label>
            <input :disabled="!isEditing" ype="date" v-model="user.birthdate"/>

            <button class="mainbutton" v-if="!isEditing">Change password</button>
            <input type="submit" v-else value="Submit" />
        </form>
    </div>
</template>

<style>
.profile-container{
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 4%;
}

.profileheader{
    /* background-color: blueviolet; */
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: flex-start;
    height: 15%;
    margin-left: 70px;
    width: 25%;
}

.subtitle{
    font-size: 40px;
    display: flex;
    align-items: center;
    justify-items: center;
}

img{
    align-self: center;
    height: 30px;
    width: 30px;
}

form {
  font-size: 19px;
  height: 90%;
  width: 60%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  /* background-color: aqua; */
}

input {
  font-size: 15px;
  width: 100%;
  padding: 10px;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  transition: all 0.1s;
  border: 0;
  margin-bottom: 32px;
}

input:focus[type="text"], input:focus[type="password"], input:focus[type="email"] {
  box-shadow: rgba(0, 0, 0, 0.9) 0 3px;
  transform: translateX(-7px) translateY(7px);
  outline: none;
}

label {
  width: 100%;
}
</style>