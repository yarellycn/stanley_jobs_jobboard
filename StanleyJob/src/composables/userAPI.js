// src/composables/userAPI.js
import { ref } from "vue";
import UserAPI from "@/api/user.js";
import { useNotifications } from '@/composables/useNotifications.js'
import { userAuth } from "@/composables/userAuth";


const {formOpen} = userAuth();
const {add} = useNotifications();

const signupOpen = ref(false);

export function userAPI() {

  function signupState() {
    signupOpen.value = true;
    formOpen.value = false;
  }

  async function register(user) {
    try {
      const result = await UserAPI.register(user);
      add(result);
    } catch (e) {
      add({title: "Error", message: "Couldn't create your account."});
    }
  }

  async function update(id, user) {
    try {
      const result = await UserAPI.update(id, user);
      add(result);
    } catch (e) {
      add({title: "Error", message: "Couldn't update your account."});
    }
  }

  async function getApplications(){
    try{
      const result = await UserAPI.getApplications();
      return result;
    } catch(e){
      add({title: "Error", message: "Get your application's history."});
    }
  }

  return { register,update, signupOpen, signupState, getApplications};
}
