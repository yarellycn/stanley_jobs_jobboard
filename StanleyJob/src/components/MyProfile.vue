<script setup>
import { ref, reactive, defineModel, onMounted } from "vue";
import { cookies } from '@/composables/cookies';
import moment from "moment";
import { updateUser, updatePassword, showDeleteAccountConfirmation } from "@/composables/userAPI.js";
import { useNotifications } from "@/composables/useNotifications.js";
import DeleteAccount from "@/components/DeleteAccount.vue";

const {add} = useNotifications();
const { getUserData } = cookies();

const model = defineModel({
    type: Object,
    default: () => ({
        user: {
            first_name: "",
            last_name: "",
            email: "",
            birthdate: "",
        },
        password: {
            current_password: "",
            new_password: "",
            confirm_new_password: "",
        }
    }),
})

//Get the value from the form and settle it on const model
onMounted(() => {
    const data = getUserData()
    const birthdate = moment(data.birthdate).format("YYYY-MM-DD")

    console.log(data)
    model.value = {
        ...model.value,
        user: {
            ...data,
            birthdate
        }
    }
})

const validateProfileForm = () => {
  let isValid = true;

  // Lastname
  if (!model.value.user.last_name.trim()) {
    add({title: "Error", message: "Please enter a last name"})

    isValid = false;
  }

  // Name
  if (!model.value.user.first_name.trim()) {
    add({title: "Error", message: "Please enter a first name"})
    isValid = false;
  }

  // Email
  if (!model.value.user.email.trim()) {
    add({title: "Error", message: "Please enter an email."})
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(model.value.user.email)) {
    add({title: "Error", message: "Invalid email."})
    isValid = false;
  }

  // Birthdate
  if (!model.value.user.birthdate.trim()) {
    add({title: "Error", message: "Please enter a birthdate."})
    isValid = false;
  }

  return isValid;
};

const validatePasswordForm = () => {
    let isValid = true;

    // Current password
    if (!model.value.password.current_password) {
        add({title: "Error", message: "Please enter your current password."})
        isValid = false;
    }

    //New password
    if (!model.value.password.new_password) {
        add({title: "Error", message: "Please enter a new password."})
        isValid = false;
    } else if (model.value.password.new_password.length < 8) {
        add({title: "Error", message: "The password must be at least 8 characters long."})
        isValid = false;
    }

  // Confirm password
    if (!model.value.password.confirm_new_password) {
        add({title: "Error", message: "Please, confirm the password."})
        isValid = false;
    } else if (model.value.password.confirm_new_password !== model.value.password.new_password) {
        add({title: "Error", message: "The passwords are not the same."})
        isValid = false;
    }

  return isValid;
}

const isEditing = ref(false)
function toggleEdit() {
    isEditing.value = !isEditing.value
}

const isChangingPassword = ref(false)
function toggleChangePassword() {
    isChangingPassword.value = !isChangingPassword.value
}

async function submitUserForm() {
    if (validateProfileForm()) {
        const res = await updateUser(model.value.user)
        if (res.success) {
            isEditing.value = false;
            add({title: "Success", message: "Your changes have been registered."})
        }
    }
}

async function submitPassword() {
    if (validatePasswordForm()) {
        console.log(model.value.password)
        const res = await updatePassword(model.value.password)
        if (res.success) {
            isChangingPassword.value = false;
            model.value = {
                ...model.value,
                password: {
                    current_password: "",
                    new_password: "",
                    confirm_new_password: ""
                }
            }
        }
        add(res.notif)
    }
}

async function deleteAccountConf(){
    showDeleteAccountConfirmation.value = true
}
</script>

<template>
    <div>
        <DeleteAccount v-if="showDeleteAccountConfirmation"/>
    </div>
    <div class="profile-container" v-if="!isChangingPassword">
        <div class="profileheader">
            <p class="subtitle">My Profile</p>
            <button @click="toggleEdit" class="editBtn">
                <img src="../assets/edit.png" class="icon" v-if="!isEditing"></img>
                <img src="../assets/close.png" class="icon" v-else></img>
            </button>
        </div>
        <form class="form-popup" id="showProfile" @submit.prevent="submitUserForm">
            <label>Last name:</label>
            <input :disabled="!isEditing" type="text" v-model="model.user.last_name"/>

            <label>First name:</label>
            <input :disabled="!isEditing" type="text" v-model="model.user.first_name"/>

            <label>Email:</label>
            <input :disabled="!isEditing" type="email" v-model="model.user.email"/>

            <label>Date of birth:</label>
            <input :disabled="!isEditing" type="date" v-model="model.user.birthdate"/>

            <div class="button-container">
                <button class="mainbutton" v-if="!isEditing" @click="toggleChangePassword">Change password</button>
                <button class="mainbutton deleteaction" type="button" v-if="!isEditing" @click="deleteAccountConf">Delete Account</button>
                <input type="submit" v-if="isEditing" value="Submit"/>
            </div>
        </form>
    </div>
    <div class="profile-container" v-else>
        <div class="change-pass-header">
            <p class="subtitle">Change Password</p>
            <button @click="toggleChangePassword">
                <img src="../assets/close.png"></img>
            </button>
        </div>
        <form class="form-popup" id="showProfile" @submit.prevent="submitPassword">
            <label>Insert your current password:</label>
            <input type="password" v-model="model.password.current_password"/>

            <label>Insert your new password:</label>
            <input type="password" v-model="model.password.new_password"/>

            <label>Confirm your new password:</label>
            <input type="password" v-model="model.password.confirm_new_password"/>

            <input type="submit" value="Submit"/>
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

.icon{
    align-self: center;
    height: 30px;
    width: 30px;
    cursor: pointer;
}

.button-container{
    width: 80%;
    display: flex;
    justify-content: space-around;
}

.mainbutton{
    height: 42px;
    margin-bottom: 25px;
    border: none;
}

.deleteaction{
    background-color: rgb(213, 63, 63) !important;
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