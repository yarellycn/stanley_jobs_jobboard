<script setup>
import { ref, defineModel, onMounted } from "vue";
import { cookies } from '@/composables/cookies';
import { userAPI } from "@/composables/userAPI.js";
import moment from "moment";

const { getUserData } = cookies();
const { update } = userAPI(); // ✅ récupère la fonction update

const user = defineModel({
    type: Object,
    default: () => ({
        first_name: "",
        last_name: "",
        email: "",
        birthdate: "",
        password: "",
    }),
})

onMounted(() => {
    const data = getUserData()
    user.value = data
    user.value.birthdate = moment(user.value.birthdate).format("YYYY-MM-DD")
})

const isEditing = ref(false)
function toggleEdit(){
    isEditing.value = !isEditing.value
}

const changePassword = ref(false)
function toggleChangePassword(){
    changePassword.value = !changePassword.value
}

async function updateUser(){
    await update(user.value.id, user.value)
}
</script>

<template>
    <div class="profile-container" v-if="!changePassword">
        <div class="profileheader">
            <p class="subtitle">My Profile</p>
            <button @click="toggleEdit" class="editBtn">
                <img src="../assets/edit.png" v-if="!isEditing"></img>
                <img src="../assets/close.png" v-else></img>
            </button>
        </div>
        <form id="showProfile" @submit.prevent="updateUser">
            <label>Last name:</label>
            <input :disabled="!isEditing" type="text" v-model="user.last_name"/>

            <label>First name:</label>
            <input :disabled="!isEditing" type="text" v-model="user.first_name"/>

            <label>Email:</label>
            <input :disabled="!isEditing" type="email" v-model="user.email"/>

            <label>Date of birth:</label>
            <input :disabled="!isEditing" type="date" v-model="user.birthdate"/>

            <button class="mainbutton" v-if="!isEditing" @click="toggleChangePassword">Change password</button>
            <input type="submit" v-else value="Submit"/>
        </form>
    </div>
    <div class="profile-container" v-else>
        <div class="change-pass-header">
            <p class="subtitle">Change Password</p>
            <button @click="toggleChangePassword">
                <img src="../assets/close.png"></img>
            </button>
        </div>
        <form id="showProfile">
            <label>Insert your current password:</label>
            <input type="password"/>

            <label>Insert your new password:</label>
            <input type="password"/>

            <label>Confirm your new password:</label>
            <input type="password"/>

            <input type="submit" value="Submit" />
        </form>
    </div>
</template>

<style scoped>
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
    align-items: center;
    justify-content: space-between;
    height: 15%;
    margin-left: 160px;
    width: 35%;
}

.change-pass-header{
    /* background-color: blueviolet; */
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 15%;
    margin-left: 115px;
    width: 42%;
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
    cursor: pointer;
}

.mainbutton{
    height: 42px;
    margin-bottom: 25px;
    border: none;
}

label {
  width: 100%;
}

/* =============== FORM ================ */
form {
  font-size: 19px;
  height: 90%;
  width: 60%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

input, .mainbutton {
  font-size: 15px;
  padding: 10px;
  box-shadow: rgba(0, 0, 0, 0.9) -7px 7px;
  transition: all 0.1s;
  border: 0;
  margin-bottom: 25px;
}

input[type="text"], input[type="email"], input[type="date"], input[type="password"]{
  width: 100%
}

input:focus[type="text"], input:focus[type="email"], input:focus[type="date"], input:focus[type="password"]{
  box-shadow: rgba(0, 0, 0, 0.9) 0 3px;
  transform: translateX(-7px) translateY(7px);
  outline: none;
}

/* =========== SUBMIT BUTTON =========== */
input[type='submit'], .mainbutton {
  width: 40%;
  background-color: var(--color3);
  cursor: pointer;
  font-size: 18px;
}

input[type='submit']:hover, .mainbutton:hover {
  transform: translateX(-2px) translateY(2px);
  box-shadow: rgba(0, 0, 0, 0.9) -5px 5px;
}

input[type='submit']:active, .mainbutton:active {
  transform: translateX(-7px) translateY(7px);
  box-shadow: none !important;
}

.editBtn{
    background-color: transparent;
    border: none;
}
</style>