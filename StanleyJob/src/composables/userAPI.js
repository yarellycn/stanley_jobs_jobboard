// src/composables/userAPI.js
import { ref } from "vue";
import UserAPI from "@/api/user.js";
import { useNotifications } from '@/composables/useNotifications.js'
import { userAuth } from "@/composables/userAuth";


const {formOpen} = userAuth();
const {add} = useNotifications();

export const signupOpen = ref(false);

export const showDeleteAccountConfirmation = ref(false)

export function signupState() {
  signupOpen.value = true;
  formOpen.value = false;
}

export async function register(user) {
  try {
    const result = await UserAPI.register(user);
    return result
  } catch (e) {
    console.log(e);
  }
}

export async function updateUser(user){
  try {
      const result = await UserAPI.updateUser(user)  // data est un tableau
      return result;
  } catch (e) {
    console.log(e);
  }
}


export async function updatePassword(passwordToVerify){
  try {
      const result = await UserAPI.updatePassword(passwordToVerify)  // data est un tableau
      return result;
  } catch (e) {
      console.log(e)
  }
}

export async function getApplications(){
  try{
    const result = await UserAPI.getApplications();
    return result;
  } catch(e){
    add({title: "Error", message: "Get your application's history."});
  }
}

export async function deleteAccount(){
  try {
    const result = await UserAPI.deleteAccount()
    return result;
  } catch (e) {
    console.log(e);
  }
}

export default { signupOpen, signupState, register, updateUser, updatePassword, deleteAccount, getApplications, showDeleteAccountConfirmation }
