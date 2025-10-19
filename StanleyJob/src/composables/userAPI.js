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
      console.log(e);
    }
  }

  async function update(id, user) {
    try {
      const result = await UserAPI.update(id, user);
      add(result);
    } catch (e) {
      console.log(e);
    }
  }

  return { register,update, signupOpen, signupState};
}
